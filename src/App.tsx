import React, { useState, useRef } from "react";
import Header from "./components/Header";
import LandingHero from "./components/LandingHero";
import ResumeUpload from "./components/ResumeUpload";
import AnalysisDashboard from "./components/AnalysisDashboard";
import Footer from "./components/Footer";
import { ResumeAnalysis } from "./types";
import { AlertCircle, RefreshCw } from "lucide-react";

export default function App() {
  const [analysis, setAnalysis] = useState<ResumeAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);

  const uploadSectionRef = useRef<HTMLDivElement>(null);

  const scrollToUpload = () => {
    uploadSectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleReset = () => {
    setAnalysis(null);
    setError(null);
    // Smooth scroll back to top on reset
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Header Navigation */}
      <Header
        onReset={handleReset}
        onScrollToUpload={scrollToUpload}
        hasResult={!!analysis}
      />

      <main className="flex-grow py-8 space-y-16">
        {!analysis ? (
          <>
            {/* Landing Hero & Features Description */}
            <LandingHero onGetStarted={scrollToUpload} />

            {/* Resume File Upload Widget Zone */}
            <div ref={uploadSectionRef} className="scroll-mt-20">
              <ResumeUpload
                onAnalysisComplete={setAnalysis}
                onError={setError}
              />
            </div>
          </>
        ) : (
          /* Report Card Analytics Dashboard */
          <div className="animate-fadeIn">
            <AnalysisDashboard
              analysis={analysis}
              onReset={handleReset}
            />
          </div>
        )}

        {/* Global Floating Error Alerts */}
        {error && (
          <div className="max-w-2xl mx-auto px-4">
            <div className="flex gap-3 items-start p-4 bg-red-50 border border-red-100 text-red-800 rounded-2xl shadow-sm">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-500" />
              <div className="space-y-1">
                <p className="font-bold text-sm">Parsing or Analysis Failed</p>
                <p className="text-xs leading-relaxed text-red-700">{error}</p>
                <button
                  onClick={handleReset}
                  className="mt-2 inline-flex items-center space-x-1.5 text-xs font-bold text-red-900 hover:underline bg-transparent border-none p-0 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Try Again</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
