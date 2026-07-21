import React, { useState, useRef, useEffect } from "react";
import { UploadCloud, FileText, CheckCircle2, AlertCircle, X, ShieldCheck, HelpCircle } from "lucide-react";
import { ResumeAnalysis } from "../types";

interface ResumeUploadProps {
  onAnalysisComplete: (result: ResumeAnalysis) => void;
  onError: (msg: string) => void;
}

export default function ResumeUpload({ onAnalysisComplete, onError }: ResumeUploadProps) {
  const [file, setFile] = useState<File | null>(null);
  const [isDragActive, setIsDragActive] = useState<boolean>(false);
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [loadingMessageIdx, setLoadingMessageIdx] = useState<number>(0);
  const [dragError, setDragError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const loadingMessages = [
    "Uploading file securely in-memory...",
    "Extracting document text layout and headers...",
    "Contact information parsing (Name, Email, Phone)...",
    "Sending extracted content to Gemini 3.5 Flash...",
    "Evaluating ATS scores and compatibility benchmarks...",
    "Analysing grammar, readability, and structural phrasing...",
    "Compiling missing technical and soft skills...",
    "Formulating custom certification and project suggestions...",
    "Synthesizing tailored interview prep questions...",
    "Assembling final metrics dashboard..."
  ];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isProcessing) {
      interval = setInterval(() => {
        setLoadingMessageIdx((prev) => (prev + 1) % loadingMessages.length);
      }, 3500);
    } else {
      setLoadingMessageIdx(0);
    }
    return () => clearInterval(interval);
  }, [isProcessing]);

  // Handle drag and drop events
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true);
    } else if (e.type === "dragleave") {
      setIsDragActive(false);
    }
  };

  const validateFile = (selectedFile: File): boolean => {
    setDragError(null);
    const ext = selectedFile.name.split(".").pop()?.toLowerCase();
    const isAllowedExt = ext === "pdf" || ext === "docx";
    const isAllowedSize = selectedFile.size <= 10 * 1024 * 1024; // 10MB

    if (!isAllowedExt) {
      setDragError("Unsupported file format. Please upload a PDF or DOCX file.");
      return false;
    }
    if (!isAllowedSize) {
      setDragError("File size exceeds 10MB limit. Please upload a smaller file.");
      return false;
    }
    return true;
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      if (validateFile(droppedFile)) {
        setFile(droppedFile);
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (validateFile(selectedFile)) {
        setFile(selectedFile);
      }
    }
  };

  const handleRemoveFile = () => {
    setFile(null);
    setUploadProgress(0);
    setDragError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleAnalyse = async () => {
    if (!file) return;

    setIsProcessing(true);
    setUploadProgress(15);
    onError("");

    // Setup an interval to simulate uploading progress until it hits 90%
    const progressInterval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev < 90) {
          return prev + Math.floor(Math.random() * 10) + 5;
        }
        return prev;
      });
    }, 400);

    try {
      const formData = new FormData();
      formData.append("resume", file);

      const response = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });

      clearInterval(progressInterval);
      setUploadProgress(100);

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to analyze resume");
      }

      const result = await response.json() as ResumeAnalysis;
      onAnalysisComplete(result);
    } catch (err: any) {
      clearInterval(progressInterval);
      console.error(err);
      onError(err.message || "An error occurred during resume analysis. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const formatBytes = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const dm = 1;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + " " + sizes[i];
  };

  return (
    <div id="upload-zone" className="max-w-xl mx-auto px-4 sm:px-0">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="text-center space-y-1.5">
          <h2 className="text-xl font-bold font-sans text-slate-900 tracking-tight">
            Analyse Your Resume
          </h2>
          <p className="text-xs text-slate-500 font-sans max-w-sm mx-auto">
            Upload your resume in PDF or Word (DOCX) format. Maximum file size is 10MB.
          </p>
        </div>

        {/* Drag & Drop Zone */}
        {!file ? (
          <div
            onDragEnter={handleDrag}
            onDragOver={handleDrag}
            onDragLeave={handleDrag}
            onDrop={handleDrop}
            onClick={triggerFileSelect}
            className={`border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-200 ${
              isDragActive
                ? "border-blue-500 bg-blue-50/50 scale-[1.01]"
                : "border-slate-200 hover:border-blue-400 hover:bg-slate-50/30"
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              onChange={handleFileChange}
              accept=".pdf,.docx"
              className="hidden"
            />
            <div className="p-3 bg-blue-50 rounded-full text-blue-600 mb-3 shadow-sm border border-blue-100">
              <UploadCloud className="w-6 h-6" />
            </div>
            <p className="text-sm font-semibold text-slate-800 font-sans">
              Drag & Drop your resume here
            </p>
            <p className="text-xs text-slate-400 font-sans mt-0.5">
              or <span className="text-blue-600 font-bold underline">browse files</span> from your device
            </p>
            <p className="text-[10px] text-slate-400 font-sans mt-3">
              Supports .pdf and .docx (Max 10MB)
            </p>
          </div>
        ) : (
          /* File Preview Zone */
          <div className="border border-slate-200 rounded-xl p-4 bg-slate-50/50 flex items-center justify-between shadow-sm">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 bg-blue-50 border border-blue-100 rounded-lg text-blue-600">
                <FileText className="w-5 h-5" />
              </div>
              <div className="space-y-0.5">
                <p className="text-xs font-bold text-slate-800 font-sans max-w-[200px] sm:max-w-[300px] truncate">
                  {file.name}
                </p>
                <p className="text-[10px] text-slate-400 font-sans">
                  {formatBytes(file.size)} &bull; {file.name.split(".").pop()?.toUpperCase()}
                </p>
              </div>
            </div>
            {!isProcessing && (
              <button
                onClick={handleRemoveFile}
                className="p-1 hover:bg-slate-200 rounded-full text-slate-400 hover:text-slate-600 transition"
                title="Remove file"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        )}

        {dragError && (
          <div className="flex items-start space-x-2 p-3 bg-amber-50 border border-amber-100 text-amber-800 rounded-lg text-xs">
            <AlertCircle className="w-4.5 h-4.5 shrink-0 mt-0.5" />
            <span className="font-sans font-medium">{dragError}</span>
          </div>
        )}

        {/* Processing State */}
        {isProcessing && (
          <div className="space-y-4">
            {/* Custom elegant progress bar */}
            <div className="space-y-1">
              <div className="flex justify-between text-[10px] font-bold text-slate-500 font-sans">
                <span>Analyzing Profile</span>
                <span>{uploadProgress}%</span>
              </div>
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden shadow-sm">
                <div
                  className="bg-gradient-to-r from-blue-500 to-blue-600 h-full rounded-full transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                ></div>
              </div>
            </div>

            {/* Interactive Rotating Message */}
            <div className="p-3 bg-blue-50 border border-blue-100/50 rounded-xl flex items-center space-x-2 text-blue-800 animate-pulse">
              <div className="w-3.5 h-3.5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-xs font-bold font-sans">
                {loadingMessages[loadingMessageIdx]}
              </p>
            </div>
          </div>
        )}

        {/* Action Button */}
        {file && !isProcessing && (
          <button
            onClick={handleAnalyse}
            className="w-full inline-flex items-center justify-center py-3 px-5 text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl shadow-sm transition-all cursor-pointer"
          >
            Analyse and Optimize Resume
          </button>
        )}

        <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-400 font-sans pt-3 border-t border-slate-100">
          <ShieldCheck className="w-3.5 h-3.5 text-green-500" />
          <span>Your data remains local and in-memory. Deletes automatically on refresh.</span>
        </div>
      </div>
    </div>
  );
}
