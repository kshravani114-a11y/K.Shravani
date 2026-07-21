import React from "react";
import { ArrowRight, Cpu, CheckCircle2, Shield, Eye, BookOpen, AlertCircle } from "lucide-react";

interface LandingHeroProps {
  onGetStarted: () => void;
}

export default function LandingHero({ onGetStarted }: LandingHeroProps) {
  const features = [
    {
      icon: Cpu,
      title: "ATS-Compatibility Engine",
      description: "Analyze your resume against common Applicant Tracking Systems to make sure you get past the automated screens.",
      color: "text-blue-600 bg-blue-50/70 border border-blue-100",
    },
    {
      icon: Eye,
      title: "Keyword & Skill Matching",
      description: "Detect missing keywords and core skills for your target industry to stand out to modern recruiters.",
      color: "text-green-600 bg-green-50/70 border border-green-100",
    },
    {
      icon: BookOpen,
      title: "Grammar & Spell Checking",
      description: "Instantly flag typos, wording bugs, readability flaws, and formatting inconsistencies.",
      color: "text-amber-600 bg-amber-50/70 border border-amber-100",
    },
    {
      icon: CheckCircle2,
      title: "Actionable AI Improvements",
      description: "Receive professionally rewritten summaries, recommended projects, courses, and custom certifications.",
      color: "text-purple-600 bg-purple-50/70 border border-purple-100",
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Upload Your Resume",
      description: "Drag and drop your PDF or DOCX resume. All processing happens immediately in-memory.",
    },
    {
      number: "02",
      title: "AI Analysis",
      description: "Gemini AI parses and scores your resume across critical vectors like grammar, formatting, and ATS compatibility.",
    },
    {
      number: "03",
      title: "Get Recommendations",
      description: "Access an interactive visual dashboard with comprehensive scores, strengths, and interview preparation tips.",
    },
  ];

  return (
    <div className="space-y-16 pb-12">
      {/* Hero Section */}
      <section className="text-center pt-12 max-w-4xl mx-auto px-4">
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 mb-6 shadow-sm border border-blue-100">
          Powered by Gemini 2.5 Active
        </span>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-sans font-black text-slate-900 tracking-tight leading-none mb-6">
          Optimize Your Resume For <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600">
            Applicant Tracking Systems
          </span>
        </h1>
        <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto mb-8 leading-relaxed font-sans">
          Get an instant, data-backed analysis of your resume. Increase your callback rate by identifying skill gaps, visual issues, and receiving tailormade interview preparation.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={onGetStarted}
            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl shadow-md transition-all cursor-pointer"
          >
            Analyse Your Resume
            <ArrowRight className="ml-2 w-4 h-4" />
          </button>
          <a
            href="#how-it-works"
            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl transition shadow-sm"
          >
            How it works
          </a>
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-xl sm:text-2xl font-sans font-bold text-slate-900 tracking-tight">
            Comprehensive ATS & Resume Optimization
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-2 font-sans">
            Our expert parser evaluates your resume structure, keyword composition, spelling, and phrasing in seconds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feat, idx) => (
            <div
              key={idx}
              className="flex gap-4 p-5 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md transition duration-200"
            >
              <div className={`p-2.5 rounded-xl h-fit shrink-0 ${feat.color}`}>
                <feat.icon className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-slate-900 font-sans">{feat.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed font-sans">{feat.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How it Works Step-by-Step */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-slate-100/50 border border-slate-200 rounded-2xl p-8 sm:p-10">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="text-xl sm:text-2xl font-sans font-bold text-slate-900 tracking-tight">
            How It Works
          </h2>
          <p className="text-blue-600 font-bold mt-1.5 text-xs font-sans tracking-wider uppercase">
            3 Simple Steps to Your Perfect Resume
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
          {steps.map((step, idx) => (
            <div key={idx} className="space-y-3 relative bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
              <span className="block text-3xl font-extrabold text-blue-600/20 font-mono">
                {step.number}
              </span>
              <h3 className="text-sm font-bold text-slate-900 font-sans">{step.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-sans">{step.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
