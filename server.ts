import express from "express";
import path from "path";
import multer from "multer";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

import { createRequire } from "module";
const require = createRequire(import.meta.url);
const pdf = require("pdf-parse");
import mammoth from "mammoth";

const app = express();
const PORT = 3000;

// Setup lazy Gemini client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is required");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Increase JSON body limits
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Setup Multer for memory storage
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (ext === ".pdf" || ext === ".docx") {
      cb(null, true);
    } else {
      cb(new Error("Only PDF and DOCX files are allowed"));
    }
  },
});

// API Routes
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.post("/api/analyze", upload.single("resume"), async (req, res) => {
  try {
    if (!req.file) {
      res.status(400).json({ error: "Please upload a resume file" });
      return;
    }

    const { buffer, originalname } = req.file;
    const ext = path.extname(originalname).toLowerCase();
    let extractedText = "";

    // 1. Extract text based on file format
    if (ext === ".pdf") {
      try {
        const parsedPdf = await pdf(buffer);
        extractedText = parsedPdf.text || "";
      } catch (pdfError: any) {
        console.error("PDF Parse error:", pdfError);
        res.status(422).json({ error: "Failed to parse PDF document. The file might be corrupted." });
        return;
      }
    } else if (ext === ".docx") {
      try {
        const parsedDocx = await mammoth.extractRawText({ buffer });
        extractedText = parsedDocx.value || "";
      } catch (docxError: any) {
        console.error("DOCX Parse error:", docxError);
        res.status(422).json({ error: "Failed to parse DOCX document. The file might be corrupted." });
        return;
      }
    }

    // Basic Validation
    if (!extractedText.trim()) {
      res.status(400).json({ error: "The uploaded file contains no readable text." });
      return;
    }

    // 2. Query Gemini API
    const ai = getGeminiClient();
    const systemInstruction = `You are an elite Executive Recruiter and ATS (Applicant Tracking System) Expert with decades of experience parsing and optimizing resumes across tech, healthcare, finance, and creative industries.
Your task is to parse and analyze the provided resume text.

You must:
1. Parse the contact information (name, email, phone) and outline sections like Skills, Education, Experience, Projects, Certifications, and Summary.
2. Critically analyze the resume's performance in terms of ATS readability, grammar, structural layout, and impact.
3. Suggest concrete, actionable improvements: better phrased professional summaries, missing technical and soft skills, recommended projects and certifications, and optimized action-verb-driven experience descriptions.
4. Generate 3-5 tailormade, highly professional interview questions based on their experience and skills.

You must strictly output a valid JSON document matching the requested JSON schema. Do not include markdown code block formatting inside your actual content, just return raw JSON text. Make sure all scores are numbers from 0 to 100.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Here is the resume text to parse and analyze:

--- RESUME TEXT ---
${extractedText}
--- END RESUME TEXT ---`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            overallScore: { type: Type.INTEGER, description: "Overall score from 0 to 100" },
            atsScore: { type: Type.INTEGER, description: "ATS compatibility score from 0 to 100" },
            grammarScore: { type: Type.INTEGER, description: "Grammar & spelling score from 0 to 100" },
            formattingScore: { type: Type.INTEGER, description: "Formatting & structure score from 0 to 100" },
            keywordScore: { type: Type.INTEGER, description: "Keyword matching score from 0 to 100" },
            readabilityScore: { type: Type.INTEGER, description: "Readability & tone score from 0 to 100" },
            summary: { type: Type.STRING, description: "Brief executive summary of the resume evaluation" },
            strengths: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of key strengths found in the resume" },
            weaknesses: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of key weaknesses or areas of concern" },
            missingSkills: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Critical skills missing that are expected for this profile" },
            grammarIssues: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Specific spelling or grammar issues found" },
            formattingSuggestions: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Formatting and structure improvements" },
            keywords: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Key professional terms, tools, or methodologies found" },
            technicalSkills: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of technical skills extracted" },
            softSkills: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of soft skills extracted" },
            recommendedProjects: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Specific projects recommendations to build/add" },
            recommendedCourses: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Suggested courses or subjects to study to fill skill gaps" },
            certificationsToConsider: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Industry-standard certifications recommended" },
            improvedSummary: { type: Type.STRING, description: "A professionally rewritten version of their summary or objective" },
            experienceSuggestions: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Suggestions to improve the work experience section" },
            projectSuggestions: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Suggestions to describe current projects more effectively" },
            resumeSectionSuggestions: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Suggestions for missing sections or structural restructuring" },
            interviewQuestions: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Top 3-5 custom interview questions based on their background" },
            finalVerdict: { type: Type.STRING, description: "A high-level concluding sentence summarizing their readiness or path" },
            parsedInfo: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING, description: "Full name of the candidate" },
                email: { type: Type.STRING, description: "Email address of the candidate" },
                phone: { type: Type.STRING, description: "Phone number of the candidate" },
                skills: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Extracted skills" },
                education: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Extracted education institutions, degrees" },
                experience: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Extracted work experience entries" },
                projects: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Extracted project entries" },
                certifications: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Extracted certifications" },
                summary: { type: Type.STRING, description: "Extracted original professional summary" }
              },
              required: ["name", "email", "phone", "skills", "education", "experience", "projects", "certifications", "summary"]
            }
          },
          required: [
            "overallScore", "atsScore", "grammarScore", "formattingScore", "keywordScore", "readabilityScore",
            "summary", "strengths", "weaknesses", "missingSkills", "grammarIssues", "formattingSuggestions",
            "keywords", "technicalSkills", "softSkills", "recommendedProjects", "recommendedCourses",
            "certificationsToConsider", "improvedSummary", "experienceSuggestions", "projectSuggestions",
            "resumeSectionSuggestions", "interviewQuestions", "finalVerdict", "parsedInfo"
          ]
        },
      },
    });

    const jsonText = response.text || "{}";
    const result = JSON.parse(jsonText);

    // Attach full resume text as requested
    result.parsedInfo.fullText = extractedText;

    res.json(result);
  } catch (error: any) {
    console.error("Analysis route error:", error);
    res.status(500).json({
      error: "An error occurred during resume analysis. Please try again.",
      details: error.message || String(error),
    });
  }
});

// Vite middleware / Static Asset configuration
async function initializeServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

// Error handling middleware for Multer or custom errors
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  if (err instanceof multer.MulterError) {
    res.status(400).json({ error: `File upload limit exceeded: ${err.message}` });
  } else if (err) {
    res.status(400).json({ error: err.message || "An unexpected upload error occurred" });
  } else {
    next();
  }
});

initializeServer();
