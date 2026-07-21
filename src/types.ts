export interface ParsedInfo {
  name: string;
  email: string;
  phone: string;
  skills: string[];
  education: string[];
  experience: string[];
  projects: string[];
  certifications: string[];
  summary: string;
  fullText?: string;
}

export interface ResumeAnalysis {
  overallScore: number;
  atsScore: number;
  grammarScore: number;
  formattingScore: number;
  keywordScore: number;
  readabilityScore: number;
  summary: string;
  strengths: string[];
  weaknesses: string[];
  missingSkills: string[];
  grammarIssues: string[];
  formattingSuggestions: string[];
  keywords: string[];
  technicalSkills: string[];
  softSkills: string[];
  recommendedProjects: string[];
  recommendedCourses: string[];
  certificationsToConsider: string[];
  improvedSummary: string;
  experienceSuggestions: string[];
  projectSuggestions: string[];
  resumeSectionSuggestions: string[];
  interviewQuestions: string[];
  finalVerdict: string;
  parsedInfo: ParsedInfo;
}
