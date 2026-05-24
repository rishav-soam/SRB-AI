import { useState } from "react";
import { 
  UserProfile, 
  TailoredResume, 
  ATSAnalysis, 
  ThemeStyle,
  ResumeGenerationResponse 
} from "./types";
import { SAMPLE_PROFILES, SAMPLE_JOBS } from "./data/samples";
import ProfileForm from "./components/ProfileForm";
import JobAnalysis from "./components/JobAnalysis";
import ResumeViewer from "./components/ResumeViewer";
import AnalysisPanel from "./components/AnalysisPanel";

import { 
  Sparkles, 
  FileText, 
  Wrench, 
  Cpu, 
  ChevronRight, 
  CheckCircle, 
  ShieldCheck, 
  HelpCircle,
  Clock,
  ArrowRight,
  User,
  AlertCircle,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Globe,
  ChevronDown,
  ChevronUp
} from "lucide-react";

export default function App() {
  // Prep-populating profile with Alex Rivera (SWE) and target job description from Samples
  // This enables one-click demonstration of the Smart Resume Builder immediately without tedious typing!
  const [profile, setProfile] = useState<UserProfile>(() => 
    JSON.parse(JSON.stringify(SAMPLE_PROFILES.software_engineer))
  );
  
  const [jobDescription, setJobDescription] = useState<string>(() => 
    SAMPLE_JOBS[0].description
  );
  
  const [instructions, setInstructions] = useState<string>("");
  const [selectedTheme, setSelectedTheme] = useState<ThemeStyle>("sans");
  
  // App response state
  const [generationOutput, setGenerationOutput] = useState<ResumeGenerationResponse | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isApiKeyIssue, setIsApiKeyIssue] = useState<boolean>(false);

  // Active layouts
  const [leftTab, setLeftTab] = useState<"profile" | "job">("job");
  const [rightTab, setRightTab] = useState<"preview" | "analysis">("preview");
  const [generationMode, setGenerationMode] = useState<"simple" | "full">("simple");
  const [showLinks, setShowLinks] = useState<boolean>(false);

  // Call server API for resume tailoring
  const handleTailorResume = async () => {
    if (jobDescription.trim().length < 20) {
      setErrorMsg("Please paste a meaningful job description (at least 20 characters).");
      return;
    }

    setIsGenerating(true);
    setErrorMsg(null);
    setIsApiKeyIssue(false);

    try {
      // Create simplified skeleton profile if in simple mode, otherwise pass full manual background
      const userProfilePayload = generationMode === "simple" 
        ? {
            personalInfo: profile.personalInfo,
            experiences: [],
            projects: [],
            educations: [],
            skills: []
          }
        : profile;

      const response = await fetch("/api/generate-resume", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          userProfile: userProfilePayload,
          jobDescription,
          instructions,
          mode: generationMode
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.details || data.error || "Failed to tailor resume.");
      }

      setGenerationOutput({
        tailoredResume: data.tailoredResume,
        atsAnalysis: data.atsAnalysis
      });
      
      // Automatically navigate user to the Tailored Resume Preview on success
      setRightTab("preview");

    } catch (err: any) {
      console.error(err);
      const errMsg = err.message || String(err);
      setErrorMsg(errMsg);
      if (errMsg.toLowerCase().includes("api") || errMsg.toLowerCase().includes("key")) {
        setIsApiKeyIssue(true);
      }
    } finally {
      setIsGenerating(false);
    }
  };

  // Keep interactive synced edit working directly from resume workspace
  const handleUpdateTailoredResume = (updated: TailoredResume) => {
    if (generationOutput) {
      setGenerationOutput({
        ...generationOutput,
        tailoredResume: updated
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#e5e7eb] flex flex-col antialiased font-sans">
      
      {/* 1. Header Bar */}
      <header 
        id="srb-header-bar"
        className="bg-[#0a0a0a] border-b border-white/10 px-4 sm:px-6 py-3.5 sm:py-4 sticky top-0 z-40 shadow-md hover:shadow-xl hover:shadow-blue-500/[0.04] hover:border-white/15 transition-all duration-300 print:hidden animate-fade-in"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center shadow-md">
              <Cpu className="w-5.5 h-5.5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h1 className="text-base font-bold text-slate-100 tracking-tight leading-none">SRB AI</h1>
                <span className="text-[10px] font-bold text-blue-400 bg-blue-950/80 border border-blue-500/35 px-2 py-0.5 rounded-full uppercase tracking-wider">v3.5 Smart</span>
              </div>
              <p className="text-xs text-slate-400 mt-1">Smart Resume Builder & ATS Tailoring Companion</p>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-6 text-xs text-slate-400">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>ATS Compliance Audit Verified</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-slate-500" />
              <span>Tailoring Time ~ 5s</span>
            </div>
          </div>
        </div>
      </header>

      {/* 2. Main Workspace Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 leading-relaxed">
        
        {/* Left Column Controls (Profile & Requirements forms) */}
        <section 
          id="srb-main-grid-left"
          className="lg:col-span-5 space-y-4 print:hidden"
        >
          {/* Approach Switcher Card */}
          <div className="bg-[#0a0a0a] border border-white/10 p-3 rounded-xl shadow-xs space-y-2">
            <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">
              Optimization Approach
            </span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setGenerationMode("simple")}
                className={`py-2 px-2.5 text-xs rounded-lg font-bold flex flex-col items-center justify-center gap-0.5 transition-all relative border cursor-pointer ${
                  generationMode === "simple"
                    ? "bg-blue-600/10 border-blue-500 text-blue-400 font-extrabold ring-1 ring-blue-500"
                    : "bg-white/5 border-white/5 text-slate-400 hover:text-slate-200"
                }`}
              >
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                  <span>💨 Fast-Draft AI</span>
                </div>
                <span className="text-[9px] text-slate-500 font-normal leading-none font-sans block mt-0.5">Contact info + Job details</span>
              </button>
              
              <button
                type="button"
                onClick={() => setGenerationMode("full")}
                className={`py-2 px-2.5 text-xs rounded-lg font-bold flex flex-col items-center justify-center gap-0.5 transition-all relative border cursor-pointer ${
                  generationMode === "full"
                    ? "bg-blue-600/10 border-blue-500 text-blue-400 font-extrabold ring-1 ring-blue-500"
                    : "bg-white/5 border-white/5 text-slate-400 hover:text-slate-205"
                }`}
              >
                <div className="flex items-center gap-1">
                  <span>💼 Full Background</span>
                </div>
                <span className="text-[9px] text-slate-500 font-normal leading-none font-sans block mt-0.5">Guided work history</span>
              </button>
            </div>
          </div>

          {/* Form wrapper cards */}
          <div className="bg-[#080808] border border-white/10 p-5 rounded-2xl shadow-md min-h-[500px]">
            {generationMode === "simple" ? (
              <div className="space-y-5 animate-fade-in text-left">
                {/* 1. Manual Contact Details Form */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5 uppercase tracking-wider">
                      <User className="w-4 h-4 text-blue-400" />
                      1. Contact Info (Manual)
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono">no login required</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-405 mb-1">Full Name</label>
                      <input
                        type="text"
                        value={profile.personalInfo.name}
                        onChange={e => setProfile({
                          ...profile,
                          personalInfo: { ...profile.personalInfo, name: e.target.value }
                        })}
                        placeholder="e.g., Taylor Jones"
                        className="w-full text-xs px-3 py-2 bg-[#0c0c0c] border border-white/10 rounded-lg text-slate-200 focus:outline-hidden focus:border-blue-500 placeholder-slate-700"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-405 mb-1">Email Address</label>
                      <input
                        type="email"
                        value={profile.personalInfo.email}
                        onChange={e => setProfile({
                          ...profile,
                          personalInfo: { ...profile.personalInfo, email: e.target.value }
                        })}
                        placeholder="e.g., taylor@example.com"
                        className="w-full text-xs px-3 py-2 bg-[#0c0c0c] border border-white/10 rounded-lg text-slate-200 focus:outline-hidden focus:border-blue-500 placeholder-slate-700"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-405 mb-1">Phone Number</label>
                      <input
                        type="text"
                        value={profile.personalInfo.phone}
                        onChange={e => setProfile({
                          ...profile,
                          personalInfo: { ...profile.personalInfo, phone: e.target.value }
                        })}
                        placeholder="e.g., +1 (555) 019-2834"
                        className="w-full text-xs px-3 py-2 bg-[#0c0c0c] border border-white/10 rounded-lg text-slate-200 focus:outline-hidden focus:border-blue-500 placeholder-slate-700"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-405 mb-1">Location (City, ST)</label>
                      <input
                        type="text"
                        value={profile.personalInfo.location}
                        onChange={e => setProfile({
                          ...profile,
                          personalInfo: { ...profile.personalInfo, location: e.target.value }
                        })}
                        placeholder="e.g., Austin, TX"
                        className="w-full text-xs px-3 py-2 bg-[#0c0c0c] border border-white/10 rounded-lg text-slate-200 focus:outline-hidden focus:border-blue-500 placeholder-slate-700"
                      />
                    </div>
                  </div>

                  {/* Optional Links collapsible */}
                  <div className="border border-white/5 bg-white/5/30 rounded-lg p-2.5">
                    <button
                      type="button"
                      onClick={() => setShowLinks(!showLinks)}
                      className="w-full flex items-center justify-between text-[11px] text-slate-404 hover:text-white font-semibold cursor-pointer"
                    >
                      <span className="flex items-center gap-1">
                        🔗 Social & Web Links <span className="text-[10px] text-slate-500 font-normal">(LinkedIn, GitHub...)</span>
                      </span>
                      <span className="text-[10px] font-mono text-slate-500">{showLinks ? "Hide ▲" : "Show ▼"}</span>
                    </button>
                    {showLinks && (
                      <div className="grid grid-cols-2 gap-2.5 mt-2.5 border-t border-white/5 pt-2.5 animate-fade-in">
                        <div>
                          <input
                            type="text"
                            value={profile.personalInfo.linkedin || ""}
                            onChange={e => setProfile({
                              ...profile,
                              personalInfo: { ...profile.personalInfo, linkedin: e.target.value }
                            })}
                            placeholder="linkedin.com/in/username"
                            className="w-full text-[11px] px-2.5 py-1.5 bg-[#0c0c0c] border border-white/10 rounded-md text-slate-200 focus:outline-hidden focus:border-blue-500 placeholder-slate-850"
                          />
                        </div>
                        <div>
                          <input
                            type="text"
                            value={profile.personalInfo.github || ""}
                            onChange={e => setProfile({
                              ...profile,
                              personalInfo: { ...profile.personalInfo, github: e.target.value }
                            })}
                            placeholder="github.com/username"
                            className="w-full text-[11px] px-2.5 py-1.5 bg-[#0c0c0c] border border-white/10 rounded-md text-slate-200 focus:outline-hidden focus:border-blue-500 placeholder-slate-850"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* 2. Job description & Skills paste area */}
                <div className="border-t border-white/5 pt-4 space-y-3">
                  <div className="flex items-center justify-between pb-1">
                    <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5 uppercase tracking-wider">
                      <Sparkles className="w-4 h-4 text-blue-400" />
                      2. Paste Job Posting & Requirements
                    </span>
                  </div>
                  
                  <JobAnalysis
                    jobDescription={jobDescription}
                    setJobDescription={setJobDescription}
                    instructions={instructions}
                    setInstructions={setInstructions}
                    selectedTheme={selectedTheme}
                    setSelectedTheme={setSelectedTheme}
                    onGenerate={handleTailorResume}
                    isGenerating={isGenerating}
                    errorMsg={errorMsg}
                    isApiKeyIssue={isApiKeyIssue}
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-4 animate-fade-in">
                {/* Navigation Control Tabs (Only in Full mode) */}
                <div className="bg-[#0a0a0a] border border-white/10 p-1 rounded-xl grid grid-cols-2 shadow-sm mb-4">
                  <button
                    type="button"
                    onClick={() => setLeftTab("job")}
                    className={`py-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 transition cursor-pointer ${
                      leftTab === "job" 
                        ? "bg-white/10 text-white shadow-xs border border-white/10" 
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>1. Target Job & Vibe</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setLeftTab("profile")}
                    className={`py-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 transition cursor-pointer ${
                      leftTab === "profile" 
                        ? "bg-white/10 text-white shadow-xs border border-white/10" 
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    <User className="w-3.5 h-3.5" />
                    <span>2. Your Background</span>
                  </button>
                </div>

                {leftTab === "job" ? (
                  <JobAnalysis
                    jobDescription={jobDescription}
                    setJobDescription={setJobDescription}
                    instructions={instructions}
                    setInstructions={setInstructions}
                    selectedTheme={selectedTheme}
                    setSelectedTheme={setSelectedTheme}
                    onGenerate={handleTailorResume}
                    isGenerating={isGenerating}
                    errorMsg={errorMsg}
                    isApiKeyIssue={isApiKeyIssue}
                  />
                ) : (
                  <ProfileForm
                    profile={profile}
                    onChange={setProfile}
                  />
                )}
              </div>
            )}
          </div>
        </section>

        {/* Right Column Canvas (Tailored Outputs paper & analysis) */}
        <section 
          id="srb-main-grid-right"
          className="lg:col-span-7 space-y-4"
        >
          {/* Output Control Tabs (Hidden on print) */}
          <div 
            id="srb-right-tabs-header"
            className="flex items-center justify-between border-b border-white/10 pb-2 print:hidden"
          >
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => setRightTab("preview")}
                className={`pb-1.5 border-b-2 transition cursor-pointer flex items-center gap-1.5 text-xs font-bold leading-none ${
                  rightTab === "preview" 
                    ? "border-blue-500 font-extrabold text-blue-400" 
                    : "border-transparent text-slate-400 hover:text-slate-200"
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>Tailored Resume</span>
              </button>
              <button
                type="button"
                onClick={() => setRightTab("analysis")}
                className={`pb-1.5 border-b-2 transition cursor-pointer flex items-center gap-1.5 text-xs font-bold leading-none ${
                  rightTab === "analysis" 
                    ? "border-blue-500 font-extrabold text-blue-400" 
                    : "border-transparent text-slate-400 hover:text-slate-200"
                }`}
              >
                <Cpu className="w-4 h-4" />
                <span>AI Match Audit Report</span>
                {generationOutput && (
                  <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold px-1.5 py-0.2 rounded-full font-mono">
                    {generationOutput.atsAnalysis.matchScore}%
                  </span>
                )}
              </button>
            </div>

            <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
              output view
            </div>
          </div>

          {/* Primary Outputs Area */}
          <div>
            {generationOutput ? (
              rightTab === "preview" ? (
                <div className="bg-[#111111] border border-white/10 rounded-2xl p-4 md:p-6 shadow-xl">
                  <ResumeViewer
                    resume={generationOutput.tailoredResume}
                    selectedTheme={selectedTheme}
                    onUpdateResume={handleUpdateTailoredResume}
                  />
                </div>
              ) : (
                <div className="bg-[#080808] border border-white/10 rounded-2xl p-6 shadow-xl">
                  <AnalysisPanel
                    analysis={generationOutput.atsAnalysis}
                  />
                </div>
              )
            ) : (
              /* Idle / Un-optimized Placement State Screen (Great Visual aesthetics) */
              <div className="bg-[#080808] border border-dashed border-white/10 rounded-2xl p-8 md:p-14 text-center space-y-6 shadow-md flex flex-col justify-center min-h-[580px]">
                <div className="w-16 h-16 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-2xl flex items-center justify-center mx-auto shadow-sm">
                  <Sparkles className="w-8 h-8 animate-pulse text-blue-400" />
                </div>
                
                <div className="space-y-2 max-w-md mx-auto">
                  <h3 className="text-lg font-bold text-slate-100 leading-tight">Your Custom Resume Awaits Optimization</h3>
                  <p className="text-xs leading-relaxed text-slate-400 font-normal">
                    We loaded a professional software background profile and a React core job posting on the left as a showcase default.
                  </p>
                </div>

                <div className="border border-white/5 bg-white/5 p-4 rounded-xl max-w-lg mx-auto text-left space-y-3">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">How it works:</span>
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
                      <span className="text-xs font-semibold text-blue-400 font-mono">Step 1</span>
                      <p className="text-[10px] text-slate-400 mt-1 leading-normal">Review background details</p>
                    </div>
                    <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
                      <span className="text-xs font-semibold text-blue-400 font-mono">Step 2</span>
                      <p className="text-[10px] text-slate-400 mt-1 leading-normal">Paste requirements</p>
                    </div>
                    <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
                      <span className="text-xs font-semibold text-blue-400 font-mono">Step 3</span>
                      <p className="text-[10px] text-slate-400 mt-1 leading-normal">Tailor experience statements</p>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    disabled={isGenerating}
                    onClick={handleTailorResume}
                    className="py-2.5 px-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-xl transition shadow-md hover:shadow-lg inline-flex items-center gap-2 cursor-pointer"
                  >
                    <span>Tailor Showcase Default Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>

        </section>

      </main>

      {/* Footer copyright bars */}
      <footer 
        id="srb-footer"
        className="bg-[#0a0a0a] border-t border-white/10 py-4 px-6 text-center text-xs text-slate-500 print:hidden mt-auto"
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2.5">
          <p>© 2026 SRB AI. Designed as an elite, high-performance Smart Resume Builder companion.</p>
          <div className="flex gap-4">
            <span className="hover:underline hover:text-slate-300 cursor-pointer">ATS Friendly standard</span>
            <span className="hover:underline hover:text-slate-300 cursor-pointer">Privacy secure</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
