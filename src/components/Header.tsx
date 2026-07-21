import React from "react";
import { Sparkles, FileText, Upload } from "lucide-react";

interface HeaderProps {
  onReset: () => void;
  onScrollToUpload: () => void;
  hasResult: boolean;
}

export default function Header({ onReset, onScrollToUpload, hasResult }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm transition-all h-14 flex items-center justify-between px-6 shrink-0">
      {/* Logo */}
      <button
        onClick={onReset}
        className="flex items-center gap-3 text-blue-600 font-sans font-semibold text-lg tracking-tight hover:opacity-90 transition-all cursor-pointer bg-transparent border-none p-0"
      >
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
          </svg>
        </div>
        <h1 className="text-lg font-bold tracking-tight text-slate-900">
          Resume <span className="text-blue-600">Analyser AI</span>
        </h1>
      </button>

      {/* Navigation/Actions */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-semibold">
          <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></span>
          Gemini 2.5 Active
        </div>

        {hasResult ? (
          <button
            onClick={onReset}
            className="flex items-center gap-1.5 px-4 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium rounded-lg transition shadow-sm cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>New Analysis</span>
          </button>
        ) : (
          <button
            onClick={onScrollToUpload}
            className="px-4 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium rounded-lg transition shadow-sm cursor-pointer"
          >
            Get Started
          </button>
        )}
      </div>
    </header>
  );
}
