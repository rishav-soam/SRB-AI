import { ATSAnalysis } from "../types";
import { 
  CheckCircle, 
  XCircle, 
  HelpCircle, 
  Sparkles, 
  Compass, 
  TrendingUp, 
  BookOpen, 
  Award,
  Users
} from "lucide-react";

interface AnalysisPanelProps {
  analysis: ATSAnalysis;
}

export default function AnalysisPanel({ analysis }: AnalysisPanelProps) {
  
  // Custom dial properties
  const score = analysis.matchScore;
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const getScoreColor = (val: number) => {
    if (val < 50) return { text: "text-rose-400", border: "border-rose-500/20", bg: "bg-rose-950/30", stroke: "stroke-rose-500", rating: "Needs Improvement" };
    if (val < 75) return { text: "text-amber-400", border: "border-amber-500/20", bg: "bg-amber-950/30", stroke: "stroke-amber-500", rating: "Moderate Match" };
    if (val < 88) return { text: "text-blue-400", border: "border-blue-500/20", bg: "bg-blue-950/30", stroke: "stroke-blue-500", rating: "Strong Match" };
    return { text: "text-emerald-400", border: "border-emerald-500/20", bg: "bg-emerald-950/30", stroke: "stroke-emerald-500", rating: "Elite Fit!" };
  };

  const status = getScoreColor(score);

  return (
    <div className="space-y-6" id="srb-analysis-panel-container">
      
      {/* Visual Header / Metric widget */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* SVG Radial Score Tracker */}
        <div className={`col-span-1 p-4 bg-[#0c0c0c] border ${status.border} rounded-xl shadow-sm flex flex-col items-center justify-center text-center`}>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">ATS Score Card</span>
          
          <div className="relative w-32 h-32 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="64"
                cy="64"
                r={radius}
                className="stroke-white/5 fill-none"
                strokeWidth="10"
              />
              <circle
                cx="64"
                cy="64"
                r={radius}
                className={`${status.stroke} fill-none transition-all duration-1000 ease-out`}
                strokeWidth="10"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className={`text-3xl font-black font-mono tracking-tight ${status.text}`}>
                {score}%
              </span>
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Matched</span>
            </div>
          </div>

          <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${status.bg} ${status.text} mt-2`}>
            {status.rating}
          </span>
        </div>

        {/* Tailored Focus card */}
        <div className="col-span-1 md:col-span-2 p-5 bg-gradient-to-br from-[#0c0c0c] to-[#121212] border border-white/10 text-white rounded-xl shadow-md flex flex-col justify-between">
          <div>
            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-blue-400 bg-blue-950/85 px-2 py-0.5 rounded uppercase tracking-wider mb-2.5">
              <Sparkles className="w-3 h-3 animate-pulse text-blue-405" /> Recruiter Optimization Target
            </span>
            <h3 className="text-base font-bold text-slate-100 leading-snug">
              Key Focus Role: <span className="text-blue-300 font-mono text-sm block md:inline">{analysis.unlockedTitle || "Optimized Candidate"}</span>
            </h3>
            <p className="text-xs text-slate-400 mt-2.5 leading-relaxed font-normal">
              We tailored your experience statements to focus heavy emphasis on the systems keywords, languages, and methodologies requested by the hiring manager.
            </p>
          </div>
          
          <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-slate-400 pr-1">
            <span>Action Verbs Utilized: <strong className="text-slate-100 font-mono font-bold">{analysis.actionVerbsCountValue || analysis.verbsList.length}</strong></span>
            <span>Keywords Injected: <strong className="text-slate-100 font-mono font-bold">{analysis.matchedKeywords.length}</strong></span>
          </div>
        </div>

      </div>

      {/* Keywords Grid Match panel */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Injected / Matched words */}
        <div className="p-4 bg-[#0c0c0c] border border-white/10 rounded-xl shadow-sm space-y-3">
          <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
            <CheckCircle className="w-4 h-4 text-emerald-400" />
            Woven ATS Keywords ({analysis.matchedKeywords.length})
          </h4>
          <p className="text-[10px] text-slate-400 leading-snug">
            These phrases were naturally integrated into your professional summary, skills lists, and active experience bullets:
          </p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {analysis.matchedKeywords.map((word, i) => (
              <span 
                key={i} 
                className="text-[10.5px] font-medium px-2 py-0.5 bg-emerald-950/35 text-emerald-400 border border-emerald-500/15 rounded-md font-mono hover:bg-emerald-950/50 transition"
              >
                {word}
              </span>
            ))}
            {analysis.matchedKeywords.length === 0 && (
              <span className="text-xs italic text-slate-450">None detected.</span>
            )}
          </div>
        </div>

        {/* Missing skills (Educational insights) */}
        <div className="p-4 bg-[#0c0c0c] border border-white/10 rounded-xl shadow-sm space-y-3">
          <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
            <XCircle className="w-4 h-4 text-amber-500" />
            Skills Gaps & Missing Terms ({analysis.missingKeywords.length})
          </h4>
          <p className="text-[10px] text-slate-400 leading-snug">
            These terms in the JD were NOT detected in your background. If you know them, consider adding them to your profile:
          </p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {analysis.missingKeywords.map((word, i) => (
              <span 
                key={i} 
                className="text-[10.5px] font-medium px-2 py-0.5 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-md font-mono hover:bg-amber-500/20 transition"
              >
                {word}
              </span>
            ))}
            {analysis.missingKeywords.length === 0 && (
              <span className="text-xs font-semibold text-emerald-400 bg-emerald-950/30 px-2.5 py-1 rounded">No key gaps! Perfect skill coverage.</span>
            )}
          </div>
        </div>

      </div>

      {/* Recruiter Strategy Analysis */}
      <div className="p-5 bg--[#0c0c0c] bg-[#0c0c0c] border border-white/10 rounded-xl shadow-sm space-y-3">
        <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5 border-b border-white/5 pb-2.5">
          <Compass className="w-4 h-4 text-blue-450 animate-pulse" />
          "Why This Will Work" — AI Strategy Review
        </h4>
        <div className="text-xs text-slate-300 leading-relaxed text-justify whitespace-pre-line font-normal">
          {analysis.whyThisWillWorkReasoning}
        </div>
      </div>

      {/* Embedded Interview Preparation Simulator */}
      <div className="p-5 bg-gradient-to-br from-indigo-950/10 to-blue-950/10 border border-indigo-500/15 rounded-xl shadow-md space-y-4">
        <div>
          <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
            <BookOpen className="w-4 h-4 text-indigo-400" />
            Interview Preparation Companion
          </h4>
          <p className="text-[10px] text-slate-400 mt-1 leading-relaxed font-normal">
            Hiring managers will ask questions targeting the items we highlighted. Prepare strategies for these key questions:
          </p>
        </div>

        <div className="space-y-2.5">
          {analysis.interviewPrepTips.map((tip, i) => (
            <div key={i} className="bg-[#0f0f0f] p-3.5 border border-white/5 rounded-xl flex gap-2.5 items-start">
              <span className="w-5 h-5 bg-indigo-500/10 text-indigo-400 rounded-full flex items-center justify-center font-mono text-xs font-bold shrink-0 mt-0.5">
                {i + 1}
              </span>
              <div>
                <p className="text-xs font-semibold text-slate-200 leading-relaxed">{tip}</p>
              </div>
            </div>
          ))}
          {analysis.interviewPrepTips.length === 0 && (
            <p className="text-xs italic text-slate-500">Questions will be generated on tailoring completion.</p>
          )}
        </div>
      </div>

    </div>
  );
}
