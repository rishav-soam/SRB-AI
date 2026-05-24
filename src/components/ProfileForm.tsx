import { useState } from "react";
import { 
  UserProfile, 
  WorkExperience, 
  Project, 
  Education, 
  SkillCategory 
} from "../types";
import { SAMPLE_PROFILES } from "../data/samples";
import { 
  Plus, 
  Trash2, 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Github, 
  Globe, 
  Briefcase, 
  GraduationCap, 
  FolderGit, 
  Wrench, 
  Award, 
  Sparkles,
  ChevronDown,
  ChevronUp
} from "lucide-react";

interface ProfileFormProps {
  profile: UserProfile;
  onChange: (profile: UserProfile) => void;
}

export default function ProfileForm({ profile, onChange }: ProfileFormProps) {
  const [activeSection, setActiveSection] = useState<string>("personal");

  const loadSample = (key: keyof typeof SAMPLE_PROFILES) => {
    onChange(JSON.parse(JSON.stringify(SAMPLE_PROFILES[key])));
  };

  const updatePersonalInfo = (fields: Partial<UserProfile["personalInfo"]>) => {
    onChange({
      ...profile,
      personalInfo: { ...profile.personalInfo, ...fields }
    });
  };

  // Work Experience Handlers
  const addExperience = () => {
    const newExp: WorkExperience = {
      id: `exp-${Date.now()}`,
      company: "Company Name",
      role: "Job Title",
      location: "City, ST",
      startDate: "Jan 2024",
      endDate: "Present",
      bullets: ["Describe a core accomplishment using active verbs."]
    };
    onChange({
      ...profile,
      experiences: [...profile.experiences, newExp]
    });
  };

  const removeExperience = (id: string) => {
    onChange({
      ...profile,
      experiences: profile.experiences.filter(e => e.id !== id)
    });
  };

  const updateExperience = (id: string, fields: Partial<WorkExperience>) => {
    onChange({
      ...profile,
      experiences: profile.experiences.map(e => e.id === id ? { ...e, ...fields } : e)
    });
  };

  const addExpBullet = (expId: string) => {
    onChange({
      ...profile,
      experiences: profile.experiences.map(e => {
        if (e.id === expId) {
          return { ...e, bullets: [...e.bullets, ""] };
        }
        return e;
      })
    });
  };

  const updateExpBullet = (expId: string, bulletIndex: number, text: string) => {
    onChange({
      ...profile,
      experiences: profile.experiences.map(e => {
        if (e.id === expId) {
          const freshBullets = [...e.bullets];
          freshBullets[bulletIndex] = text;
          return { ...e, bullets: freshBullets };
        }
        return e;
      })
    });
  };

  const removeExpBullet = (expId: string, bulletIndex: number) => {
    onChange({
      ...profile,
      experiences: profile.experiences.map(e => {
        if (e.id === expId) {
          return { ...e, bullets: e.bullets.filter((_, i) => i !== bulletIndex) };
        }
        return e;
      })
    });
  };

  // Projects Handlers
  const addProject = () => {
    const newProj: Project = {
      id: `proj-${Date.now()}`,
      title: "New Project",
      technologies: ["React", "TypeScript"],
      description: "Short description of what you designed.",
      bullets: ["Built core structures resulting in high-efficiency data fetching."]
    };
    onChange({
      ...profile,
      projects: [...profile.projects, newProj]
    });
  };

  const removeProject = (id: string) => {
    onChange({
      ...profile,
      projects: profile.projects.filter(p => p.id !== id)
    });
  };

  const updateProject = (id: string, fields: Partial<Project>) => {
    onChange({
      ...profile,
      projects: profile.projects.map(p => p.id === id ? { ...p, ...fields } : p)
    });
  };

  const addProjBullet = (projId: string) => {
    onChange({
      ...profile,
      projects: profile.projects.map(p => {
        if (p.id === projId) {
          return { ...p, bullets: [...p.bullets, ""] };
        }
        return p;
      })
    });
  };

  const updateProjBullet = (projId: string, bulletIndex: number, text: string) => {
    onChange({
      ...profile,
      projects: profile.projects.map(p => {
        if (p.id === projId) {
          const freshBullets = [...p.bullets];
          freshBullets[bulletIndex] = text;
          return { ...p, bullets: freshBullets };
        }
        return p;
      })
    });
  };

  const removeProjBullet = (projId: string, bulletIndex: number) => {
    onChange({
      ...profile,
      projects: profile.projects.map(p => {
        if (p.id === projId) {
          return { ...p, bullets: p.bullets.filter((_, i) => i !== bulletIndex) };
        }
        return p;
      })
    });
  };

  // Education Handlers
  const addEducation = () => {
    const newEdu: Education = {
      id: `edu-${Date.now()}`,
      institution: "Institution",
      degree: "Degree / Study Field",
      location: "City, ST",
      graduationDate: "May 2025"
    };
    onChange({
      ...profile,
      educations: [...profile.educations, newEdu]
    });
  };

  const removeEducation = (id: string) => {
    onChange({
      ...profile,
      educations: profile.educations.filter(e => e.id !== id)
    });
  };

  const updateEducation = (id: string, fields: Partial<Education>) => {
    onChange({
      ...profile,
      educations: profile.educations.map(e => e.id === id ? { ...e, ...fields } : e)
    });
  };

  // Skills handlers
  const addSkillCategory = () => {
    const newCat: SkillCategory = {
      category: "Skills Category",
      skills: ["Skill A", "Skill B"]
    };
    onChange({
      ...profile,
      skills: [...profile.skills, newCat]
    });
  };

  const removeSkillCategory = (index: number) => {
    onChange({
      ...profile,
      skills: profile.skills.filter((_, i) => i !== index)
    });
  };

  const updateSkillCategoryName = (index: number, name: string) => {
    onChange({
      ...profile,
      skills: profile.skills.map((c, i) => i === index ? { ...c, category: name } : c)
    });
  };

  const updateSkillCategoryTags = (index: number, tagsText: string) => {
    const tagArray = tagsText.split(",").map(t => t.trim()).filter(Boolean);
    onChange({
      ...profile,
      skills: profile.skills.map((c, i) => i === index ? { ...c, skills: tagArray } : c)
    });
  };

  // Certifications list
  const updateCertifications = (text: string) => {
    const certArray = text.split("\n").map(c => c.trim()).filter(Boolean);
    onChange({
      ...profile,
      certifications: certArray
    });
  };

  const toggleSection = (sec: string) => {
    setActiveSection(activeSection === sec ? "" : sec);
  };

  return (
    <div className="space-y-6" id="srb-profile-form-container">
      {/* Sample Quick Load Buttons */}
      <div className="bg-white/5 border border-white/10 p-4 rounded-xl shadow-md">
        <label className="block text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2.5 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-blue-400" />
          Quick Load Sample Background Profiles
        </label>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => loadSample("software_engineer")}
            className="text-xs py-2 px-3 bg-[#0c0c0c] hover:bg-white/10 text-slate-200 hover:text-white border border-white/10 rounded-lg transition font-medium flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
          >
            <span>Alex Rivera (SWE)</span>
          </button>
          <button
            type="button"
            onClick={() => loadSample("marketing_intern")}
            className="text-xs py-2 px-3 bg-[#0c0c0c] hover:bg-white/10 text-slate-200 hover:text-white border border-white/10 rounded-lg transition font-medium flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
          >
            <span>Taylor Chen (Marketer)</span>
          </button>
        </div>
      </div>

      {/* Accordion Form Sections */}
      <div className="space-y-3.5">
        
        {/* Personal Details Section */}
        <div className="bg-[#080808] border border-white/10 rounded-xl overflow-hidden shadow-sm">
          <button
            type="button"
            onClick={() => toggleSection("personal")}
            className="w-full card-header p-4 flex items-center justify-between text-left font-bold text-slate-200 bg-white/5 hover:bg-white/8 transition cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <User className="w-4 h-4 text-blue-400" />
              Personal Info & Contact
            </span>
            {activeSection === "personal" ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
          </button>
          
          {activeSection === "personal" && (
            <div className="p-4 border-t border-white/10 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Full Name</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={profile.personalInfo.name}
                      onChange={e => updatePersonalInfo({ name: e.target.value })}
                      placeholder="Taylor Jones"
                      className="w-full text-xs pl-8 pr-3 py-2 bg-[#0c0c0c] border border-white/10 rounded-lg text-slate-200 focus:outline-hidden focus:border-blue-500 placeholder-slate-700"
                    />
                    <span className="absolute left-2.5 top-2.5 text-slate-500"><User className="w-3.5 h-3.5"/></span>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Email Address</label>
                  <div className="relative">
                    <input
                      type="email"
                      value={profile.personalInfo.email}
                      onChange={e => updatePersonalInfo({ email: e.target.value })}
                      placeholder="taylor@example.com"
                      className="w-full text-xs pl-8 pr-3 py-2 bg-[#0c0c0c] border border-white/10 rounded-lg text-slate-200 focus:outline-hidden focus:border-blue-500 placeholder-slate-700"
                    />
                    <span className="absolute left-2.5 top-2.5 text-slate-500"><Mail className="w-3.5 h-3.5"/></span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Phone Number</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={profile.personalInfo.phone}
                      onChange={e => updatePersonalInfo({ phone: e.target.value })}
                      placeholder="+1 (555) 000-0000"
                      className="w-full text-xs pl-8 pr-3 py-2 bg-[#0c0c0c] border border-white/10 rounded-lg text-slate-200 focus:outline-hidden focus:border-blue-500 placeholder-slate-700"
                    />
                    <span className="absolute left-2.5 top-2.5 text-slate-500"><Phone className="w-3.5 h-3.5"/></span>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Location</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={profile.personalInfo.location}
                      onChange={e => updatePersonalInfo({ location: e.target.value })}
                      placeholder="San Francisco, CA"
                      className="w-full text-xs pl-8 pr-3 py-2 bg-[#0c0c0c] border border-white/10 rounded-lg text-slate-200 focus:outline-hidden focus:border-blue-500 placeholder-slate-700"
                    />
                    <span className="absolute left-2.5 top-2.5 text-slate-500"><MapPin className="w-3.5 h-3.5"/></span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-slate-400 mb-1">LinkedIn Username</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={profile.personalInfo.linkedin || ""}
                      onChange={e => updatePersonalInfo({ linkedin: e.target.value })}
                      placeholder="linkedin.com/in/taylor"
                      className="w-full text-[11px] pl-8 pr-2 py-2 bg-[#0c0c0c] border border-white/10 rounded-lg text-slate-200 focus:outline-hidden focus:border-blue-500 placeholder-slate-700"
                    />
                    <span className="absolute left-2.5 top-2.5 text-slate-500"><Linkedin className="w-3.5 h-3.5" /></span>
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-400 mb-1">GitHub Username</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={profile.personalInfo.github || ""}
                      onChange={e => updatePersonalInfo({ github: e.target.value })}
                      placeholder="github.com/taylor"
                      className="w-full text-[11px] pl-8 pr-2 py-2 bg-[#0c0c0c] border border-white/10 rounded-lg text-slate-200 focus:outline-hidden focus:border-blue-500 placeholder-slate-700"
                    />
                    <span className="absolute left-2.5 top-2.5 text-slate-500"><Github className="w-3.5 h-3.5" /></span>
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-400 mb-1">Personal Website</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={profile.personalInfo.website || ""}
                      onChange={e => updatePersonalInfo({ website: e.target.value })}
                      placeholder="taylordev.com"
                      className="w-full text-[11px] pl-8 pr-2 py-2 bg-[#0c0c0c] border border-white/10 rounded-lg text-slate-200 focus:outline-hidden focus:border-blue-500 placeholder-slate-700"
                    />
                    <span className="absolute left-2.5 top-2.5 text-slate-500"><Globe className="w-3.5 h-3.5" /></span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Work Experience Section */}
        <div className="bg-[#080808] border border-white/10 rounded-xl overflow-hidden shadow-sm">
          <button
            type="button"
            onClick={() => toggleSection("experience")}
            className="w-full card-header p-4 flex items-center justify-between text-left font-bold text-slate-200 bg-white/5 hover:bg-white/8 transition cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-blue-400" />
              Work & Internship History ({profile.experiences.length})
            </span>
            {activeSection === "experience" ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
          </button>
          
          {activeSection === "experience" && (
            <div className="p-4 border-t border-white/10 space-y-4">
              {profile.experiences.map((exp, index) => (
                <div key={exp.id} className="p-4 border border-white/10 hover:border-white/20 rounded-lg bg-white/5 hover:bg-white/8 transition relative space-y-3">
                  <div className="absolute right-3 top-3">
                    <button
                      type="button"
                      onClick={() => removeExperience(exp.id)}
                      className="text-rose-400 hover:text-rose-300 hover:bg-rose-955/35 p-1.5 rounded-lg transition cursor-pointer"
                      title="Remove experience block"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <span className="inline-flex items-center justify-center bg-white/10 text-slate-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-white/15 mb-1">
                    Job #{index + 1}
                  </span>

                  <div className="grid grid-cols-2 gap-3 mr-8">
                    <div>
                      <label className="block text-[10px] font-medium text-slate-400 uppercase tracking-widest">Company / Organization</label>
                      <input
                        type="text"
                        value={exp.company}
                        onChange={e => updateExperience(exp.id, { company: e.target.value })}
                        className="w-full text-xs font-semibold py-1.5 px-2 bg-[#0c0c0c] border border-white/10 text-slate-200 rounded focus:outline-hidden focus:border-blue-500 mt-1"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-medium text-slate-400 uppercase tracking-widest">Role / Title</label>
                      <input
                        type="text"
                        value={exp.role}
                        onChange={e => updateExperience(exp.id, { role: e.target.value })}
                        className="w-full text-xs font-semibold py-1.5 px-2 bg-[#0c0c0c] border border-white/10 text-slate-200 rounded focus:outline-hidden focus:border-blue-500 mt-1"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[10px] font-medium text-slate-400 uppercase tracking-widest">Location</label>
                      <input
                        type="text"
                        value={exp.location}
                        onChange={e => updateExperience(exp.id, { location: e.target.value })}
                        className="w-full text-xs py-1.5 px-2 bg-[#0c0c0c] border border-white/10 text-slate-200 rounded focus:outline-hidden focus:border-blue-500 mt-1"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-medium text-slate-400 uppercase tracking-widest">Start Date</label>
                      <input
                        type="text"
                        value={exp.startDate}
                        onChange={e => updateExperience(exp.id, { startDate: e.target.value })}
                        className="w-full text-xs py-1.5 px-2 bg-[#0c0c0c] border border-white/10 text-slate-200 rounded focus:outline-hidden focus:border-blue-500 mt-1"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-medium text-slate-400 uppercase tracking-widest">End Date</label>
                      <input
                        type="text"
                        value={exp.endDate}
                        onChange={e => updateExperience(exp.id, { endDate: e.target.value })}
                        className="w-full text-xs py-1.5 px-2 bg-[#0c0c0c] border border-white/10 text-slate-200 rounded focus:outline-hidden focus:border-blue-500 mt-1"
                      />
                    </div>
                  </div>

                  {/* Bullet accomplishments */}
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
                      <span>Bullet Accomplishments (Active & Quantifiable)</span>
                      <button
                        type="button"
                        onClick={() => addExpBullet(exp.id)}
                        className="text-[10px] lowercase text-blue-400 hover:text-blue-300 flex items-center gap-0.5 cursor-pointer font-semibold"
                      >
                        <Plus className="w-3 h-3" /> add bullet
                      </button>
                    </label>
                    <div className="space-y-1.5">
                      {exp.bullets.map((b, bi) => (
                        <div key={bi} className="flex gap-1.5 items-center">
                          <span className="text-slate-500 text-xs font-mono">•</span>
                          <input
                            type="text"
                            value={b}
                            onChange={e => updateExpBullet(exp.id, bi, e.target.value)}
                            placeholder="Wrote robust code targeting X..."
                            className="flex-1 text-xs py-1 px-2 bg-[#0c0c0c] border border-white/10 text-slate-200 rounded focus:outline-hidden focus:border-blue-500"
                          />
                          <button
                            type="button"
                            onClick={() => removeExpBullet(exp.id, bi)}
                            className="text-slate-500 hover:text-rose-450 p-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={addExperience}
                className="w-full py-2.5 border-2 border-dashed border-white/10 hover:border-white/20 hover:bg-white/5 text-xs font-medium text-slate-400 hover:text-slate-200 rounded-lg flex items-center justify-center gap-1.5 cursor-pointer transition"
              >
                <Plus className="w-3.5 h-3.5" /> Add Experience
              </button>
            </div>
          )}
        </div>

        {/* Projects Section */}
        <div className="bg-[#080808] border border-white/10 rounded-xl overflow-hidden shadow-sm">
          <button
            type="button"
            onClick={() => toggleSection("projects")}
            className="w-full card-header p-4 flex items-center justify-between text-left font-bold text-slate-200 bg-white/5 hover:bg-white/8 transition cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <FolderGit className="w-4 h-4 text-blue-400" />
              Projects & Portfolios ({profile.projects.length})
            </span>
            {activeSection === "projects" ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
          </button>
          
          {activeSection === "projects" && (
            <div className="p-4 border-t border-white/10 space-y-4">
              {profile.projects.map((proj, index) => (
                <div key={proj.id} className="p-4 border border-white/10 hover:border-white/20 rounded-lg bg-white/5 hover:bg-white/8 transition relative space-y-3">
                  <div className="absolute right-3 top-3">
                    <button
                      type="button"
                      onClick={() => removeProject(proj.id)}
                      className="text-rose-400 hover:text-rose-300 hover:bg-rose-955/35 p-1.5 rounded-lg transition cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <span className="inline-flex items-center justify-center bg-white/10 text-slate-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-white/15 mb-1">
                    Project #{index + 1}
                  </span>

                  <div className="grid grid-cols-2 gap-3 mr-8">
                    <div>
                      <label className="block text-[10px] font-medium text-slate-400 uppercase tracking-widest">Project Title</label>
                      <input
                        type="text"
                        value={proj.title}
                        onChange={e => updateProject(proj.id, { title: e.target.value })}
                        className="w-full text-xs font-semibold py-1.5 px-2 bg-[#0c0c0c] border border-white/10 text-slate-200 rounded focus:outline-hidden focus:border-blue-500 mt-1"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-medium text-slate-400 uppercase tracking-widest">Technologies (comma separated)</label>
                      <input
                        type="text"
                        value={proj.technologies.join(", ")}
                        onChange={e => updateProject(proj.id, { technologies: e.target.value.split(",").map(t => t.trim()).filter(Boolean) })}
                        placeholder="React, AWS, Node.js"
                        className="w-full text-xs font-semibold py-1.5 px-2 bg-[#0c0c0c] border border-white/10 text-slate-200 rounded focus:outline-hidden focus:border-blue-500 mt-1"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-medium text-slate-400 uppercase tracking-widest">Brief Description</label>
                    <input
                      type="text"
                      value={proj.description}
                      onChange={e => updateProject(proj.id, { description: e.target.value })}
                      className="w-full text-xs py-1.5 px-2 bg-[#0c0c0c] border border-white/10 text-slate-200 rounded focus:outline-hidden focus:border-blue-500 mt-1"
                    />
                  </div>

                  {/* Bullet accomplishments */}
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
                      <span>Bullets Accomplishments</span>
                      <button
                        type="button"
                        onClick={() => addProjBullet(proj.id)}
                        className="text-[10px] lowercase text-blue-400 hover:text-blue-300 flex items-center gap-0.5 cursor-pointer font-semibold"
                      >
                        <Plus className="w-3 h-3" /> add bullet
                      </button>
                    </label>
                    <div className="space-y-1.5">
                      {proj.bullets.map((b, bi) => (
                        <div key={bi} className="flex gap-1.5 items-center">
                          <span className="text-slate-500 text-xs font-mono">•</span>
                          <input
                            type="text"
                            value={b}
                            onChange={e => updateProjBullet(proj.id, bi, e.target.value)}
                            placeholder="Crafted state synchronization engines..."
                            className="flex-1 text-xs py-1 px-2 bg-[#0c0c0c] border border-white/10 text-slate-200 rounded focus:outline-hidden focus:border-blue-500"
                          />
                          <button
                            type="button"
                            onClick={() => removeProjBullet(proj.id, bi)}
                            className="text-slate-500 hover:text-rose-450 p-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={addProject}
                className="w-full py-2.5 border-2 border-dashed border-white/10 hover:border-white/20 hover:bg-white/5 text-xs font-medium text-slate-400 hover:text-slate-200 rounded-lg flex items-center justify-center gap-1.5 cursor-pointer transition"
              >
                <Plus className="w-3.5 h-3.5" /> Add Project
              </button>
            </div>
          )}
        </div>

        {/* Education Section */}
        <div className="bg-[#080808] border border-white/10 rounded-xl overflow-hidden shadow-sm">
          <button
            type="button"
            onClick={() => toggleSection("education")}
            className="w-full card-header p-4 flex items-center justify-between text-left font-bold text-slate-200 bg-white/5 hover:bg-white/8 transition cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-blue-400" />
              Education / Credentials ({profile.educations.length})
            </span>
            {activeSection === "education" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
          
          {activeSection === "education" && (
            <div className="p-4 border-t border-white/10 space-y-4">
              {profile.educations.map((edu, index) => (
                <div key={edu.id} className="p-3 border border-white/10 hover:border-white/20 rounded-lg bg-white/5 hover:bg-white/8 relative space-y-3">
                  <div className="absolute right-3 top-3">
                    <button
                      type="button"
                      onClick={() => removeEducation(edu.id)}
                      className="text-rose-400 hover:text-rose-300 hover:bg-rose-955/35 p-1.5 rounded-lg transition cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <span className="inline-flex items-center justify-center bg-white/10 text-slate-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-white/15 mb-1">
                    Education #{index + 1}
                  </span>

                  <div className="grid grid-cols-2 gap-3 mr-8">
                    <div>
                      <label className="block text-[10px] font-medium text-slate-400 uppercase tracking-widest">University / Institution</label>
                      <input
                        type="text"
                        value={edu.institution}
                        onChange={e => updateEducation(edu.id, { institution: e.target.value })}
                        className="w-full text-xs font-semibold py-1.5 px-2 bg-[#0c0c0c] border border-white/10 text-slate-200 rounded focus:outline-hidden focus:border-blue-500 mt-1"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-medium text-slate-400 uppercase tracking-widest">Degree & Field of Study</label>
                      <input
                        type="text"
                        value={edu.degree}
                        onChange={e => updateEducation(edu.id, { degree: e.target.value })}
                        className="w-full text-xs font-semibold py-1.5 px-2 bg-[#0c0c0c] border border-white/10 text-slate-200 rounded focus:outline-hidden focus:border-blue-500 mt-1"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[10px] font-medium text-slate-400 uppercase tracking-widest">City, State</label>
                      <input
                        type="text"
                        value={edu.location}
                        onChange={e => updateEducation(edu.id, { location: e.target.value })}
                        className="w-full text-xs py-1.5 px-2 bg-[#0c0c0c] border border-white/10 text-slate-200 rounded focus:outline-hidden focus:border-blue-500 mt-1"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-medium text-slate-400 uppercase tracking-widest">Graduation Date</label>
                      <input
                        type="text"
                        value={edu.graduationDate}
                        onChange={e => updateEducation(edu.id, { graduationDate: e.target.value })}
                        className="w-full text-xs py-1.5 px-2 bg-[#0c0c0c] border border-white/10 text-slate-200 rounded focus:outline-hidden focus:border-blue-500 mt-1"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-medium text-slate-400 uppercase tracking-widest">GPA & Details</label>
                      <input
                        type="text"
                        value={edu.gpaOrDetails || ""}
                        onChange={e => updateEducation(edu.id, { gpaOrDetails: e.target.value })}
                        className="w-full text-xs py-1.5 px-2 bg-[#0c0c0c] border border-white/10 text-slate-200 rounded focus:outline-hidden focus:border-blue-500 mt-1"
                      />
                    </div>
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={addEducation}
                className="w-full py-2.5 border-2 border-dashed border-white/10 hover:border-white/20 hover:bg-white/5 text-xs font-medium text-slate-400 hover:text-slate-200 rounded-lg flex items-center justify-center gap-1.5 cursor-pointer transition"
              >
                <Plus className="w-3.5 h-3.5" /> Add Academic Step
              </button>
            </div>
          )}
        </div>

        {/* Skills & Categories Section */}
        <div className="bg-[#080808] border border-white/10 rounded-xl overflow-hidden shadow-sm">
          <button
            type="button"
            onClick={() => toggleSection("skills")}
            className="w-full card-header p-4 flex items-center justify-between text-left font-bold text-slate-200 bg-white/5 hover:bg-white/8 transition cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <Wrench className="w-4 h-4 text-blue-400" />
              Skills & Expertise Categories ({profile.skills.length})
            </span>
            {activeSection === "skills" ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
          </button>
          
          {activeSection === "skills" && (
            <div className="p-4 border-t border-white/10 space-y-4">
              <p className="text-[10px] text-slate-400 italic">
                Tip: Grouping skills helps recruiters scan. Enter each skill separated by commas.
              </p>

              {profile.skills.map((skillCat, index) => (
                <div key={index} className="p-3 border border-white/10 rounded-lg bg-white/5 hover:bg-white/8 relative space-y-2">
                  <div className="absolute right-3 top-3">
                    <button
                      type="button"
                      onClick={() => removeSkillCategory(index)}
                      className="text-rose-400 hover:text-rose-300 hover:bg-rose-955/35 p-1.5 rounded-lg transition cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mr-8">
                    <div>
                      <label className="block text-[10px] font-medium text-slate-400 uppercase tracking-widest">Category Name</label>
                      <input
                        type="text"
                        value={skillCat.category}
                        onChange={e => updateSkillCategoryName(index, e.target.value)}
                        placeholder="Languages, Frameworks, Certs"
                        className="w-full text-xs font-semibold py-1.5 px-2 bg-[#0c0c0c] border border-white/10 text-slate-200 rounded focus:outline-hidden focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-medium text-slate-400 uppercase tracking-widest">Skills (comma separated)</label>
                      <input
                        type="text"
                        value={skillCat.skills.join(", ")}
                        onChange={e => updateSkillCategoryTags(index, e.target.value)}
                        placeholder="JavaScript, Python, C++"
                        className="w-full text-xs py-1.5 px-2 bg-[#0c0c0c] border border-white/10 text-slate-200 rounded focus:outline-hidden focus:border-blue-500"
                      />
                    </div>
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={addSkillCategory}
                className="w-full py-2.5 border-2 border-dashed border-white/10 hover:border-white/20 hover:bg-white/5 text-xs font-medium text-slate-400 hover:text-slate-200 rounded-lg flex items-center justify-center gap-1.5 transition cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add Skills Group
              </button>
            </div>
          )}
        </div>

        {/* Certifications Section */}
        <div className="bg-[#080808] border border-white/10 rounded-xl overflow-hidden shadow-sm">
          <button
            type="button"
            onClick={() => toggleSection("certs")}
            className="w-full card-header p-4 flex items-center justify-between text-left font-bold text-slate-200 bg-white/5 hover:bg-white/8 transition cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <Award className="w-4 h-4 text-blue-400" />
              Certifications & Badges ({profile.certifications?.length || 0})
            </span>
            {activeSection === "certs" ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
          </button>
          
          {activeSection === "certs" && (
            <div className="p-4 border-t border-white/10 space-y-2">
              <label className="block text-xs font-medium text-slate-400">Enter each certification on a new line:</label>
              <textarea
                value={(profile.certifications || []).join("\n")}
                onChange={e => updateCertifications(e.target.value)}
                placeholder="AWS Certified Cloud Practitioner&#10;Google Professional Data Engineer&#10;Scrum Alliance CSM"
                className="w-full h-24 text-xs p-2.5 bg-[#0c0c0c] border border-white/10 text-slate-200 rounded-lg focus:outline-hidden focus:border-blue-500 font-mono placeholder-slate-700"
              />
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
