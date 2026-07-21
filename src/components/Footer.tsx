import React from "react";
import { FileText } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-50 border-t border-gray-100 py-10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-2">
            <div className="p-1.5 bg-blue-50 rounded-lg text-blue-600">
              <FileText className="w-4 h-4" />
            </div>
            <span className="font-sans font-semibold text-gray-900 tracking-tight">
              Resume Analyser
            </span>
          </div>
          <p className="text-xs text-gray-500 font-sans">
            &copy; {year} Resume Analyser. Real-time ATS, grammar, and layout evaluation. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
