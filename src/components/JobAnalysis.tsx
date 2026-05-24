import { useState } from "react";
import { ThemeStyle } from "../types";
import { SAMPLE_JOBS } from "../data/samples";
import { 
  FileText, 
  Sparkles, 
  ArrowRight, 
  Compass, 
  Bookmark,
  CheckCircle,
  HelpCircle,
  AlertTriangle
} from "lucide-react";

interface JobAnalysisProps {
  jobDescription: string;
  setJobDescription: (jd: string) => void;
  instructions: string;
  setInstructions: (ins: string) => void;
  selectedTheme: ThemeStyle;
  setSelectedTheme: (theme: ThemeStyle) => void;
  onGenerate: () => void;
  isGenerating: boolean;
  errorMsg: string | null;
  isApiKeyIssue?: boolean;
}

export default function JobAnalysis({
  jobDescription,
  setJobDescription,
  instructions,
  setInstructions,
  selectedTheme,
  setSelectedTheme,
  onGenerate,
  isGenerating,
  errorMsg,
  isApiKeyIssue
}: JobAnalysisProps) {
  
  // Rotating funny/educational loading messages to keep user engaged during API fetch
  const loadingTips = [
    "Analyzing critical keywords from the job description...",
    "Re-writing experience bullets using active verbs and metrics...",
    "Injecting the ideal ATS key terms and taxonomy hierarchy...",
    "Checking readability density and optimizing line-height ratios...",
    "Structuring summary statements to match recruiter search filters...",
    "Mapping raw user credentials with exact skill categories..."
  ];
  const [currentTipIndex, setCurrentTipIndex] = useState(0);

  useState(() => {
    let interval: NodeJS.Timeout;
    if (isGenerating) {
      interval = setInterval(() => {
        setCurrentTipIndex((prev) => (prev + 1) % loadingTips.length);
      }, 3500);
    }
    return () => clearInterval(interval);
  });

  const loadJob = (index: number) => {
    setJobDescription(SAMPLE_JOBS[index].description);
  };

  const themes: { id: ThemeStyle; name: string; desc: string; preview: string }[] = [
    { 
      id: "serif", 
      name: "Classic Serif", 
      desc: "Perfect for Finance, Law, Consulting, and Corporate roles.", 
      preview: "font-serif text-slate-800" 
    },
    { 
      id: "sans", 
      name: "Elegant Sans", 
      desc: "Balanced, modern professional. Great for big tech & general roles.", 
      preview: "font-sans text-slate-900" 
    },
    { 
      id: "swiss", 
      name: "Clean Swiss", 
      desc: "Minimalist, generous line spacing, asymmetric. Highly modern.", 
      preview: "font-sans text-stone-900 tracking-wide" 
    },
    { 
      id: "mono", 
      name: "Tech Mono", 
      desc: "Developer / Cybersecurity specialized. Highly structural layout.", 
      preview: "font-mono text-zinc-900 text-xs" 
    }
  ];

  return (
    <div className="space-y-6" id="srb-job-analysis-container">
      {/* Sample Job Presets */}
      <div>
        <label className="block text-xs font-semibold text-slate-450 uppercase tracking-widest mb-2.5 flex items-center gap-1.5">
          <Bookmark className="w-3.5 h-3.5 text-blue-400" />
          Quick Load Sample Job Descriptions
        </label>
        <div className="flex flex-wrap gap-2">
          {SAMPLE_JOBS.map((job, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => loadJob(idx)}
              className="text-xs py-1.5 px-3 bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 text-slate-300 rounded-lg transition font-medium cursor-pointer"
            >
              {job.title} ({job.company})
            </button>
          ))}
        </div>
      </div>

      {/* Main Textarea */}
      <div className="space-y-1.5">
        <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center justify-between">
          <span className="flex items-center gap-1">
            <FileText className="w-4 h-4 text-blue-400" />
            Paste Target Job Posting / Requirements *
          </span>
          <span className="text-[10px] text-slate-500 lowercase italic">minimum 20 characters</span>
        </label>
        <textarea
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste requirements, duties, or full job page dump here..."
          className="w-full h-44 text-xs p-3.5 bg-[#0c0c0c] border border-white/10 rounded-xl focus:outline-hidden focus:border-blue-500 text-slate-200 leading-relaxed shadow-inner"
        />
      </div>

      {/* Visual Design Style Selector */}
      <div className="space-y-3">
        <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
          <Compass className="w-4 h-4 text-blue-400" />
          Choose Resume Layout Typography & Vibe
        </label>
        <div className="grid grid-cols-2 gap-3">
          {themes.map((theme) => (
            <button
              key={theme.id}
              type="button"
              onClick={() => setSelectedTheme(theme.id)}
              className={`text-left p-3 border rounded-xl transition cursor-pointer relative flex flex-col justify-between h-24 ${
                selectedTheme === theme.id 
                  ? "border-blue-500 bg-blue-500/10 ring-1 ring-blue-500" 
                  : "border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/8"
              }`}
            >
              {selectedTheme === theme.id && (
                <div className="absolute right-2 top-2">
                  <span className="w-4 h-4 bg-blue-500 text-white rounded-full flex items-center justify-center text-[10px] font-bold">✓</span>
                </div>
              )}
              <div>
                <span className="block text-xs font-bold text-slate-100">{theme.name}</span>
                <span className="block text-[10px] text-slate-400 mt-0.5 leading-tight">{theme.desc}</span>
              </div>
              <div className="text-[10px] border-t border-white/5 pt-1.5 mt-2 text-slate-500 font-mono flex items-center justify-between">
                <span>preview font:</span>
                <strong className={`${theme.preview} text-slate-200`}>Aa Bb Code</strong>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Optional prompts */}
      <div className="space-y-1.5">
        <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-widest">
          Extra Directives for SRB AI (Optional)
        </label>
        <input
          type="text"
          value={instructions}
          onChange={(e) => setInstructions(e.target.value)}
          placeholder="e.g., 'Emphasize cloud architecture', 'make summary punchy', 'keep to 1 page'"
          className="w-full text-xs px-3 py-2 bg-[#0c0c0c] border border-white/10 text-slate-200 focus:outline-hidden focus:border-blue-500 rounded-lg placeholder-slate-600"
        />
      </div>

      {/* Errors display */}
      {errorMsg && (
        <div className="p-3.5 bg-rose-950/30 border border-rose-500/30 rounded-xl text-rose-200 space-y-2 text-xs">
          <div className="flex gap-2 items-start">
            <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-rose-400">Generation Failed</p>
              <p className="text-[11px] leading-relaxed mt-0.5">{errorMsg}</p>
            </div>
          </div>
          {isApiKeyIssue && (
            <div className="border-t border-rose-500/25 pt-2 mt-1 bg-rose-950/45 p-2 rounded text-[11px] leading-relaxed text-rose-300">
              <strong className="block text-rose-200 font-bold mb-0.5">API Key Missing or Invalid</strong>
              Please insert your Gemini API key in the <strong className="text-white">Settings &gt; Secrets</strong> workspace panel in Google AI Studio to perform real resume optimization.
            </div>
          )}
        </div>
      )}

      {/* Trigger Button with custom animated loading steps */}
      <button
        type="button"
        disabled={isGenerating || jobDescription.trim().length < 20}
        onClick={onGenerate}
        className={`w-full py-3 px-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition duration-200 ${
          isGenerating 
            ? "bg-white/5 border border-white/5 text-slate-500 cursor-not-allowed"
            : jobDescription.trim().length < 20
              ? "bg-white/5 border border-white/5 text-slate-500 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 cursor-pointer"
        }`}
      >
        {isGenerating ? (
          <div className="flex flex-col items-center py-1">
            <div className="flex items-center gap-2">
              <svg className="animate-spin h-4 w-4 text-blue-400" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              <span className="text-slate-200 font-bold">Optimizing Resume with Gemini AI...</span>
            </div>
            <p className="text-[10px] text-slate-400 font-sans italic mt-1.5 animate-pulse max-w-sm text-center font-medium">
              {loadingTips[currentTipIndex]}
            </p>
          </div>
        ) : (
          <>
            <Sparkles className="w-4 h-4 animate-pulse text-white" />
            <span>Generate & Tailor Resume Now</span>
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </button>
    </div>
  );
}
