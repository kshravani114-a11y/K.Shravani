import React, { useState } from "react";
import {
  FileText,
  CheckCircle,
  AlertTriangle,
  Award,
  ChevronRight,
  BookOpen,
  Briefcase,
  Layers,
  Sparkles,
  Phone,
  Mail,
  User,
  ExternalLink,
  ChevronDown,
  Info
} from "lucide-react";
import { ResumeAnalysis } from "../types";
import {
  ResponsiveContainer,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Bar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend
} from "recharts";

interface AnalysisDashboardProps {
  analysis: ResumeAnalysis;
  onReset: () => void;
}

export default function AnalysisDashboard({ analysis, onReset }: AnalysisDashboardProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "parsed" | "improvements" | "interview">("overview");
  const [expandedQuestionIdx, setExpandedQuestionIdx] = useState<number | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const {
    overallScore,
    atsScore,
    grammarScore,
    formattingScore,
    keywordScore,
    readabilityScore,
    summary,
    strengths,
    weaknesses,
    missingSkills,
    grammarIssues,
    formattingSuggestions,
    keywords,
    technicalSkills,
    softSkills,
    recommendedProjects,
    recommendedCourses,
    certificationsToConsider,
    improvedSummary,
    experienceSuggestions,
    projectSuggestions,
    resumeSectionSuggestions,
    interviewQuestions,
    finalVerdict,
    parsedInfo,
  } = analysis;

  const handleCopySummary = () => {
    navigator.clipboard.writeText(improvedSummary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Chart Data preparation
  const metricsData = [
    { name: "ATS Compatibility", score: atsScore, fill: "#2563EB" },
    { name: "Grammar & Spelling", score: grammarScore, fill: "#10B981" },
    { name: "Formatting & Structure", score: formattingScore, fill: "#F59E0B" },
    { name: "Keywords Alignment", score: keywordScore, fill: "#8B5CF6" },
    { name: "Readability Score", score: readabilityScore, fill: "#EC4899" },
  ];

  const radarData = [
    { subject: "ATS Match", A: atsScore, fullMark: 100 },
    { subject: "Grammar", A: grammarScore, fullMark: 100 },
    { subject: "Formatting", A: formattingScore, fullMark: 100 },
    { subject: "Keywords", A: keywordScore, fullMark: 100 },
    { subject: "Readability", A: readabilityScore, fullMark: 100 },
  ];

  // Circular progress matching the ResuScan AI overall score
  const CircularProgress = ({ score, size = 120, strokeWidth = 10, color = "text-blue-600" }) => {
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const strokeDashoffset = circumference - (score / 100) * circumference;

    return (
      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        <svg className="transform -rotate-90" width={size} height={size}>
          <circle
            className="text-slate-100"
            strokeWidth={strokeWidth}
            stroke="currentColor"
            fill="transparent"
            r={radius}
            cx={size / 2}
            cy={size / 2}
          />
          <circle
            className={`${color} transition-all duration-1000 ease-out`}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            stroke="currentColor"
            fill="transparent"
            r={radius}
            cx={size / 2}
            cy={size / 2}
          />
        </svg>
        <div className="absolute flex flex-col items-center">
          <span className="text-3xl font-extrabold text-slate-900 font-sans">{score}</span>
          <span className="text-[9px] uppercase tracking-wider font-bold text-slate-400">Overall</span>
        </div>
      </div>
    );
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600 bg-green-50 border-green-100";
    if (score >= 60) return "text-orange-600 bg-orange-50 border-orange-100";
    return "text-red-600 bg-red-50 border-red-100";
  };

  const getRingColor = (score: number) => {
    if (score >= 80) return "text-blue-600";
    if (score >= 60) return "text-orange-500";
    return "text-red-500";
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 pb-16">
      {/* Upper summary card - matching the ResuScan header style */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm flex flex-col lg:flex-row items-center justify-between gap-6">
        <div className="space-y-3 text-center lg:text-left max-w-2xl">
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-100">
              Analysis Completed
            </span>
            <span className="text-xs text-slate-400 font-sans">
              Candidate parsed: <strong className="text-slate-700 font-semibold">{parsedInfo.name || "Anonymous"}</strong>
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight font-sans">
            Optimized Resume Performance Report
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-sans">
            {summary}
          </p>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs font-semibold text-slate-600 leading-relaxed italic">
            &ldquo;{finalVerdict}&rdquo;
          </div>
        </div>

        <div className="shrink-0 flex items-center gap-4 px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl">
          <CircularProgress score={overallScore} size={96} strokeWidth={8} color={getRingColor(overallScore)} />
          <div className="space-y-1.5">
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block">
              Verdict Status
            </span>
            <span className={`px-2 py-1 rounded text-[10px] font-black border uppercase block text-center ${getScoreColor(overallScore)}`}>
              {overallScore >= 80 ? "Strong Match" : overallScore >= 60 ? "Requires Tuning" : "Needs Work"}
            </span>
          </div>
        </div>
      </div>

      {/* Navigation tabs */}
      <div className="flex border-b border-slate-200 overflow-x-auto scrollbar-none gap-1">
        {(["overview", "parsed", "improvements", "interview"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2.5 text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all border-b-2 -mb-px cursor-pointer ${
              activeTab === tab
                ? "border-blue-600 text-blue-600 font-extrabold"
                : "border-transparent text-slate-400 hover:text-slate-600"
            }`}
          >
            {tab === "overview" && "Dashboard Overview"}
            {tab === "parsed" && "Parsed Information"}
            {tab === "improvements" && "AI Action Suggestions"}
            {tab === "interview" && "Interview Simulator"}
          </button>
        ))}
      </div>

      {/* Tab contents */}
      {activeTab === "overview" && (
        <div className="grid grid-cols-12 gap-6 animate-fadeIn">
          {/* Column 1: col-span-3 (Scores Ring and Metric Meters) */}
          <div className="col-span-12 lg:col-span-3 flex flex-col gap-6">
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex flex-col items-center text-center">
              <div className="mb-4">
                <CircularProgress score={overallScore} size={128} strokeWidth={9} color={getRingColor(overallScore)} />
              </div>
              <h3 className="text-base font-bold text-slate-900">{parsedInfo.name || "Alexander Pierce"}</h3>
              <p className="text-xs text-slate-500 font-medium">Candidate Profile</p>

              <div className="mt-6 w-full space-y-3.5">
                <div className="space-y-1">
                  <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    <span>ATS Compatibility</span>
                    <span className="text-blue-600">{atsScore}%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-blue-600 h-full transition-all duration-500" style={{ width: `${atsScore}%` }}></div>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    <span>Grammar & Syntax</span>
                    <span className="text-emerald-600">{grammarScore}%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-full transition-all duration-500" style={{ width: `${grammarScore}%` }}></div>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    <span>Formatting</span>
                    <span className="text-amber-600">{formattingScore}%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-amber-500 h-full transition-all duration-500" style={{ width: `${formattingScore}%` }}></div>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    <span>Keyword Score</span>
                    <span className="text-indigo-600">{keywordScore}%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-indigo-500 h-full transition-all duration-500" style={{ width: `${keywordScore}%` }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Strengths box */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-4">Key Strengths</h3>
              <div className="space-y-3">
                {strengths.slice(0, 3).map((str, idx) => (
                  <div key={idx} className="flex gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-green-50 border border-green-100 flex items-center justify-center shrink-0">
                      <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"></path>
                      </svg>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{str}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: col-span-5 (Skills Distribution Radar & Technical Inventory) */}
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-6">
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex flex-col h-72">
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-4">Skills Distribution Radar</h3>
              <div className="flex-1 flex items-center justify-center relative">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={radarData}>
                    <PolarGrid stroke="#E5E7EB" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: "#6B7280", fontSize: 10, fontWeight: "bold" }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: "#9CA3AF" }} />
                    <Radar name="Resume Metric" dataKey="A" stroke="#2563eb" fill="#2563eb" fillOpacity={0.1} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="flex-1 bg-white p-5 rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">Extracted Technical Inventory</h3>
              <div className="flex flex-wrap gap-1.5 content-start max-h-36 overflow-y-auto pr-1">
                {parsedInfo.skills.map((skill, idx) => (
                  <span key={idx} className="px-2 py-0.5 bg-slate-100 text-slate-700 text-xs font-semibold rounded border border-slate-200">
                    {skill}
                  </span>
                ))}
              </div>

              {missingSkills.length > 0 && (
                <div className="mt-4 p-3 bg-amber-50/50 border border-amber-100 rounded-xl">
                  <h4 className="text-[9px] font-extrabold text-amber-800 uppercase tracking-wider mb-1.5">Missing Critical Keywords</h4>
                  <div className="flex flex-wrap gap-2">
                    {missingSkills.slice(0, 4).map((sk, idx) => (
                      <span key={idx} className="text-xs font-bold text-amber-700">
                        + {sk}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Column 3: col-span-4 (AI Summary & Interview Readiness) */}
          <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
            <div className="bg-slate-900 text-white p-5 rounded-2xl shadow-lg flex flex-col h-1/2 min-h-[220px] overflow-hidden">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-5 h-5 bg-blue-500 rounded flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                  </svg>
                </div>
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400">AI Refined Summary</h3>
              </div>
              <div className="relative flex-1 overflow-hidden flex flex-col justify-between">
                <p className="text-xs text-slate-300 italic leading-relaxed overflow-y-auto max-h-32 pr-1">
                  "{improvedSummary}"
                </p>
                <div className="mt-3 flex justify-end">
                  <button
                    onClick={handleCopySummary}
                    className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-blue-400 text-[10px] font-bold rounded border border-slate-700 uppercase transition-colors"
                  >
                    {copied ? "Copied!" : "Copy Suggestion"}
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex-1 overflow-hidden flex flex-col">
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">Interview Readiness</h3>
              <div className="space-y-3 flex-1 overflow-y-auto pr-1">
                {interviewQuestions.slice(0, 2).map((q, idx) => (
                  <div key={idx} className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                    <p className="text-[10px] font-bold text-slate-900 mb-0.5">Custom Challenge {idx + 1}:</p>
                    <p className="text-xs text-slate-600 italic">"{q}"</p>
                  </div>
                ))}
              </div>
              <div className="mt-3 pt-3 border-t border-slate-100">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-bold text-slate-400 uppercase">Final Verdict</span>
                  <span className="px-2 py-0.5 bg-green-50 text-green-700 border border-green-200 text-[9px] font-black rounded uppercase">
                    Strong Candidate
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Parsed Resume Details */}
      {activeTab === "parsed" && (
        <div className="space-y-6 animate-fadeIn">
          {/* Contact Details Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">Extracted Contact Info</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center space-x-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                <User className="w-4 h-4 text-blue-500" />
                <div>
                  <p className="text-[9px] text-slate-400 font-bold uppercase">Name</p>
                  <p className="text-xs font-semibold text-slate-800">{parsedInfo.name || "Not extracted"}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 bg-slate-50 rounded-xl border border-slate-100 truncate">
                <Mail className="w-4 h-4 text-blue-500" />
                <div className="truncate w-full">
                  <p className="text-[9px] text-slate-400 font-bold uppercase">Email Address</p>
                  <p className="text-xs font-semibold text-slate-800 truncate" title={parsedInfo.email}>
                    {parsedInfo.email || "Not extracted"}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                <Phone className="w-4 h-4 text-blue-500" />
                <div>
                  <p className="text-[9px] text-slate-400 font-bold uppercase">Phone Number</p>
                  <p className="text-xs font-semibold text-slate-800">{parsedInfo.phone || "Not extracted"}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Section details */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Skills parsed list */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3 lg:col-span-1">
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Skills Found</h3>
              <div className="flex flex-wrap gap-1.5 max-h-96 overflow-y-auto scrollbar-none pr-1">
                {parsedInfo.skills.length > 0 ? (
                  parsedInfo.skills.map((sk, idx) => (
                    <span key={idx} className="px-2.5 py-1 bg-slate-100 text-slate-700 text-xs font-semibold rounded border border-slate-200">
                      {sk}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-slate-400 font-sans">No skills detected. Try adding a custom skills section.</span>
                )}
              </div>
            </div>

            {/* Education and Experience Timeline */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-5 lg:col-span-2">
              {/* Experience timeline */}
              <div className="space-y-3">
                <div className="flex items-center space-x-2 text-slate-900">
                  <Briefcase className="w-4.5 h-4.5 text-slate-500" />
                  <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Work History</h3>
                </div>
                <div className="border-l-2 border-slate-100 pl-4 space-y-3 ml-2">
                  {parsedInfo.experience.length > 0 ? (
                    parsedInfo.experience.map((exp, idx) => (
                      <div key={idx} className="relative space-y-0.5">
                        <span className="absolute -left-[21px] top-1.5 w-2 h-2 rounded-full bg-blue-500 ring-4 ring-white"></span>
                        <p className="text-xs text-slate-700 font-medium font-sans leading-relaxed">{exp}</p>
                      </div>
                    ))
                  ) : (
                    <span className="text-xs text-slate-400 font-sans">No corporate experience entries parsed.</span>
                  )}
                </div>
              </div>

              {/* Education institutions list */}
              <div className="space-y-3 pt-3 border-t border-slate-100">
                <div className="flex items-center space-x-2 text-slate-900">
                  <BookOpen className="w-4.5 h-4.5 text-slate-500" />
                  <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Education & Academics</h3>
                </div>
                <ul className="space-y-2 pl-2">
                  {parsedInfo.education.length > 0 ? (
                    parsedInfo.education.map((edu, idx) => (
                      <li key={idx} className="flex gap-2 items-start text-xs text-slate-700 font-sans leading-relaxed">
                        <span className="w-1.5 h-1.5 bg-slate-400 rounded-full mt-2 shrink-0"></span>
                        <span>{edu}</span>
                      </li>
                    ))
                  ) : (
                    <span className="text-xs text-slate-400 font-sans">No academic listings detected.</span>
                  )}
                </ul>
              </div>
            </div>
          </div>

          {/* Full Parsed Text (Foldable) */}
          {parsedInfo.fullText && (
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Original Parsed Resume Text</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Raw layout string processed by the document parser. Useful for confirming ATS text extraction reliability.
              </p>
              <pre className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-[10px] text-slate-500 font-mono whitespace-pre-wrap max-h-60 overflow-y-auto leading-relaxed">
                {parsedInfo.fullText}
              </pre>
            </div>
          )}
        </div>
      )}

      {/* Tab 3: AI Action Suggestions */}
      {activeTab === "improvements" && (
        <div className="space-y-6 animate-fadeIn">
          {/* Improved Professional Summary */}
          <div className="bg-slate-900 text-white border border-slate-800 rounded-2xl p-5 shadow-lg space-y-3">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-4.5 h-4.5 text-blue-400" />
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-300">AI-Rewritten Professional Summary</h3>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Recruiters read profiles for only 6 seconds. This rewrite implements optimized keywords and impact-driven tone:
            </p>
            <div className="p-4 bg-slate-800/60 border border-slate-700 rounded-xl text-xs text-slate-200 leading-relaxed italic relative">
              <span className="absolute top-1 left-2 text-2xl text-slate-600 font-serif leading-none">&ldquo;</span>
              <p className="pl-4 pr-2">{improvedSummary}</p>
            </div>
            <div className="flex justify-end pt-1">
              <button
                onClick={handleCopySummary}
                className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-blue-400 text-[10px] font-bold rounded border border-slate-700 uppercase transition-colors"
              >
                {copied ? "Copied!" : "Copy Suggestion"}
              </button>
            </div>
          </div>

          {/* Missing elements (Skills, coursework) block */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Missing Skills list */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Skills Gaps (Add these to resume)</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Missing skills commonly found in competitive job listings matching your candidate profile:
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {missingSkills.map((sk, idx) => (
                  <span key={idx} className="px-2.5 py-1 bg-amber-50 text-amber-700 text-xs font-bold rounded border border-amber-100">
                    + {sk}
                  </span>
                ))}
              </div>
            </div>

            {/* Experience suggested updates */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Optimizing Experience Descriptions</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Use strong metrics and action verbs to expand your bullet points:
              </p>
              <ul className="space-y-2 pt-1">
                {experienceSuggestions.map((sug, idx) => (
                  <li key={idx} className="flex gap-2 text-xs text-slate-600 leading-relaxed">
                    <ChevronRight className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-0.5" />
                    <span>{sug}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Recommended actions list */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-5">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Next Steps: Gaps & Upskilling</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Courses */}
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Recommended Studies</span>
                <ul className="space-y-1.5 text-xs text-slate-600 leading-relaxed">
                  {recommendedCourses.map((crs, idx) => (
                    <li key={idx} className="flex gap-1.5 items-start">
                      <span className="text-blue-500 font-bold">&bull;</span>
                      <span>{crs}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Projects */}
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Recommended Projects</span>
                <ul className="space-y-1.5 text-xs text-slate-600 leading-relaxed">
                  {recommendedProjects.map((prj, idx) => (
                    <li key={idx} className="flex gap-1.5 items-start">
                      <span className="text-green-500 font-bold">&bull;</span>
                      <span>{prj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Certifications */}
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Recommended Certifications</span>
                <ul className="space-y-1.5 text-xs text-slate-600 leading-relaxed">
                  {certificationsToConsider.map((crt, idx) => (
                    <li key={idx} className="flex gap-1.5 items-start">
                      <span className="text-orange-500 font-bold">&bull;</span>
                      <span>{crt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Interview Simulator Prep */}
      {activeTab === "interview" && (
        <div className="space-y-6 animate-fadeIn">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div className="flex items-center space-x-2 text-blue-600">
              <Award className="w-4.5 h-4.5 text-indigo-500" />
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Tailored Interview Simulator</h3>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Based on your parsed background and target profile skill sets, our system generated customized technical and behavioral interview questions you are highly likely to encounter:
            </p>

            <div className="space-y-3 pt-2">
              {interviewQuestions.map((q, idx) => (
                <div
                  key={idx}
                  className="border border-slate-200 rounded-xl bg-slate-50/40 hover:bg-slate-50 transition overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedQuestionIdx(expandedQuestionIdx === idx ? null : idx)}
                    className="w-full px-4 py-3 flex items-center justify-between text-left cursor-pointer bg-transparent border-none outline-none"
                  >
                    <div className="flex items-start space-x-2.5">
                      <span className="flex items-center justify-center w-5.5 h-5.5 rounded bg-blue-50 border border-blue-100 text-blue-700 text-xs font-extrabold font-mono shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <p className="text-xs font-bold text-slate-800 leading-relaxed pr-4">{q}</p>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 shrink-0 transition duration-300 ${
                        expandedQuestionIdx === idx ? "transform rotate-180" : ""
                      }`}
                    />
                  </button>

                  {expandedQuestionIdx === idx && (
                    <div className="px-4 pb-4 pt-1 border-t border-slate-100 space-y-3 animate-fadeIn">
                      <div className="flex items-start space-x-2 text-blue-700 bg-blue-50/50 p-3 rounded-lg text-[11px] font-medium leading-relaxed">
                        <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-blue-800 block mb-0.5">Expert Response Strategy:</strong>
                          Answer using the <strong>STAR Method (Situation, Task, Action, Result)</strong>. Highlight a specific project or role where you used relevant skills. Quantify the final results using metrics. Keep the response around 2 minutes.
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
