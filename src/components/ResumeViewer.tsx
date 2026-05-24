import { useState } from "react";
import { TailoredResume, ThemeStyle } from "../types";
import { 
  Printer, 
  Copy, 
  Edit3, 
  Check, 
  Globe, 
  Linkedin, 
  Github, 
  Mail, 
  Phone, 
  MapPin,
  ExternalLink,
  Undo,
  FileDown
} from "lucide-react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

interface ResumeViewerProps {
  resume: TailoredResume;
  selectedTheme: ThemeStyle;
  onUpdateResume: (updated: TailoredResume) => void;
}

export default function ResumeViewer({ resume, selectedTheme, onUpdateResume }: ResumeViewerProps) {
  const [isCopied, setIsCopied] = useState(false);
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);
  const [editingField, setEditingField] = useState<{ section: string; id?: string; index?: number; fieldName?: string } | null>(null);
  const [editValue, setEditValue] = useState("");

  // Print function
  const handlePrint = () => {
    window.print();
  };

  // High-performance client-side jsPDF download function
  const handleDownloadPdf = async () => {
    if (isDownloadingPdf) return;
    try {
      setIsDownloadingPdf(true);
      
      const element = document.getElementById("srb-resume-printable-area");
      if (!element) {
        alert("Resume print canvas element not found.");
        return;
      }
      
      // Close active text input editor to prevent incomplete rendering
      if (editingField) {
        setEditingField(null);
      }
      
      // Let any open editor elements transition smoothly
      await new Promise((resolve) => setTimeout(resolve, 150));

      const options = {
        scale: 2.5, // Crisp high-definition scale
        useCORS: true,
        allowTaint: true,
        backgroundColor: "#ffffff",
        logging: false
      };

      const canvas = await html2canvas(element, options);
      const imgData = canvas.toDataURL("image/jpeg", 0.98);

      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth(); // Standard layout width (210mm)
      const pdfHeight = pdf.internal.pageSize.getHeight(); // Standard layout height (297mm)

      // Retain visual aspect ratio elements
      const imgWidth = pdfWidth;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      let heightLeft = imgHeight;
      let position = 0;

      // Draw initial page
      pdf.addImage(imgData, "JPEG", 0, position, imgWidth, imgHeight);
      heightLeft -= pdfHeight;

      // Build sequential pages recursively
      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "JPEG", 0, position, imgWidth, imgHeight);
        heightLeft -= pdfHeight;
      }

      // Design nice custom filename metadata
      const candidateName = resume.personalInfo.name 
        ? resume.personalInfo.name.trim().replace(/\s+/g, "_") 
        : "Tailored";
      pdf.save(`${candidateName}_Resume_ATS_Tailored.pdf`);
    } catch (error) {
      console.error("Failed to generate PDF snapshot:", error);
    } finally {
      setIsDownloadingPdf(false);
    }
  };

  // Plain Text / Markdown copy function
  const handleCopyToClipboard = () => {
    let md = `# ${resume.personalInfo.name}\n`;
    md += `${resume.personalInfo.location} | ${resume.personalInfo.phone} | ${resume.personalInfo.email}\n`;
    if (resume.personalInfo.linkedin) md += `LinkedIn: ${resume.personalInfo.linkedin} `;
    if (resume.personalInfo.github) md += `| GitHub: ${resume.personalInfo.github} `;
    if (resume.personalInfo.website) md += `| Website: ${resume.personalInfo.website}`;
    md += `\n\n## PROFESSIONAL SUMMARY\n${resume.professionalSummary}\n\n`;

    md += `## SKILLS\n`;
    resume.skills.forEach(s => {
      md += `* **${s.category}**: ${s.skills.join(", ")}\n`;
    });
    md += `\n`;

    md += `## EXPERIENCE\n`;
    resume.experiences.forEach(exp => {
      md += `### ${exp.role} | ${exp.company} | ${exp.startDate} - ${exp.endDate}\n`;
      md += `*Location: ${exp.location}*\n`;
      exp.bullets.forEach(b => {
        md += `- ${b}\n`;
      });
      md += `\n`;
    });

    md += `## PROJECTS\n`;
    resume.projects.forEach(p => {
      md += `### ${p.title} (${p.technologies.join(", ")})\n`;
      p.bullets.forEach(b => {
        md += `- ${b}\n`;
      });
      md += `\n`;
    });

    md += `## EDUCATION\n`;
    resume.educations.forEach(edu => {
      md += `### ${edu.degree} | ${edu.institution}\n`;
      md += `*${edu.graduationDate} | ${edu.location}* ${edu.gpaOrDetails ? `(${edu.gpaOrDetails})` : ""}\n\n`;
    });

    if (resume.certifications && resume.certifications.length > 0) {
      md += `## CERTIFICATIONS\n`;
      resume.certifications.forEach(c => {
        md += `- ${c}\n`;
      });
    }

    navigator.clipboard.writeText(md).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    });
  };

  // Live on-page editor methods
  const startEdit = (section: string, value: string, id?: string, index?: number, fieldName?: string) => {
    setEditingField({ section, id, index, fieldName });
    setEditValue(value);
  };

  const saveEdit = () => {
    if (!editingField) return;

    const { section, id, index, fieldName } = editingField;
    const freshResume = { ...resume };

    if (section === "personal") {
      const field = fieldName as keyof typeof resume.personalInfo;
      freshResume.personalInfo = {
        ...freshResume.personalInfo,
        [field]: editValue
      };
    } else if (section === "summary") {
      freshResume.professionalSummary = editValue;
    } else if (section === "skills-category" && index !== undefined) {
      freshResume.skills = freshResume.skills.map((s, idx) => 
        idx === index ? { ...s, category: editValue } : s
      );
    } else if (section === "skills-tags" && index !== undefined) {
      const parsedTags = editValue.split(",").map(t => t.trim()).filter(Boolean);
      freshResume.skills = freshResume.skills.map((s, idx) => 
        idx === index ? { ...s, skills: parsedTags } : s
      );
    } else if (section === "experience" && id) {
      freshResume.experiences = freshResume.experiences.map(exp => {
        if (exp.id === id) {
          if (fieldName === "bullets" && index !== undefined) {
            const updatedBullets = [...exp.bullets];
            updatedBullets[index] = editValue;
            return { ...exp, bullets: updatedBullets };
          } else if (fieldName) {
            return { ...exp, [fieldName]: editValue };
          }
        }
        return exp;
      });
    } else if (section === "project" && id) {
      freshResume.projects = freshResume.projects.map(proj => {
        if (proj.id === id) {
          if (fieldName === "bullets" && index !== undefined) {
            const updatedBullets = [...proj.bullets];
            updatedBullets[index] = editValue;
            return { ...proj, bullets: updatedBullets };
          } else if (fieldName === "technologies") {
            return { ...proj, technologies: editValue.split(",").map(t => t.trim()).filter(Boolean) };
          } else if (fieldName) {
            return { ...proj, [fieldName]: editValue };
          }
        }
        return proj;
      });
    } else if (section === "education" && id) {
      freshResume.educations = freshResume.educations.map(edu => {
        if (edu.id === id && fieldName) {
          return { ...edu, [fieldName]: editValue };
        }
        return edu;
      });
    } else if (section === "certification" && index !== undefined) {
      const updatedCerts = [...(freshResume.certifications || [])];
      updatedCerts[index] = editValue;
      freshResume.certifications = updatedCerts;
    }

    onUpdateResume(freshResume);
    setEditingField(null);
  };

  // Helper styles based on typography theme selection
  const getThemeClass = (): { container: string; header: string; headingCol: string; bodyFont: string; textMuted: string } => {
    switch (selectedTheme) {
      case "serif":
        return {
          container: "font-serif bg-white text-stone-900 border-none",
          header: "text-center pb-4 border-b border-stone-300",
          headingCol: "font-serif text-[13px] font-bold text-stone-800 tracking-wide uppercase border-b border-stone-200 pb-1 mt-6 mb-3",
          bodyFont: "font-serif text-[12.5px] leading-relaxed",
          textMuted: "text-stone-600 text-xs"
        };
      case "swiss":
        return {
          container: "font-sans bg-stone-50 text-zinc-900 border-none tracking-normal px-12 py-14",
          header: "text-left pb-6 border-l-4 border-zinc-900 pl-4",
          headingCol: "font-sans text-[11px] font-black text-zinc-900 tracking-widest uppercase border-b border-zinc-300 pb-1 mt-7 mb-3",
          bodyFont: "font-sans text-[12px] leading-relaxed text-zinc-800",
          textMuted: "text-zinc-500 text-[11px]"
        };
      case "mono":
        return {
          container: "font-mono bg-zinc-50 text-zinc-900 border border-zinc-200 antialiased p-8",
          header: "text-left pb-4 border-b border-dashed border-zinc-300",
          headingCol: "font-mono text-[11px] font-bold text-zinc-900 py-1 border-y border-zinc-200 my-4 uppercase tracking-wider",
          bodyFont: "font-mono text-[11px] leading-relaxed text-zinc-800",
          textMuted: "text-zinc-500 text-[10px]"
        };
      case "sans":
      default:
        return {
          container: "font-sans bg-white text-slate-800 border-none",
          header: "text-left pb-5 border-b border-slate-100",
          headingCol: "font-sans text-xs font-bold text-blue-900 uppercase tracking-widest pb-1 mt-5 mb-2.5 border-b border-slate-100",
          bodyFont: "font-sans text-xs leading-relaxed text-slate-700",
          textMuted: "text-slate-500 text-[11px]"
        };
    }
  };

  const style = getThemeClass();

  // Helper component to render inline editable field
  const EditableText = ({ 
    text, 
    valueKey, 
    section, 
    id, 
    index, 
    fieldName, 
    className = "" 
  }: { 
    text: string; 
    valueKey: string; 
    section: string; 
    id?: string; 
    index?: number; 
    fieldName?: string; 
    className?: string;
  }) => {
    const isEditing = editingField?.section === section && 
                      editingField?.id === id && 
                      editingField?.index === index && 
                      editingField?.fieldName === fieldName;

    if (isEditing) {
      return (
        <span className="inline-flex items-center gap-1.5 w-full bg-yellow-50/50 p-1 rounded border border-yellow-250 z-10" onClick={(e) => e.stopPropagation()}>
          <input
            type="text"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            className="flex-1 text-xs py-0.5 px-1 bg-white border border-slate-300 rounded font-sans text-slate-900"
            autoFocus
            onKeyDown={(e) => {
              if (e.key === "Enter") saveEdit();
              if (e.key === "Escape") setEditingField(null);
            }}
          />
          <button
            type="button"
            onClick={saveEdit}
            className="p-0.5 bg-blue-600 text-white rounded hover:bg-blue-700 cursor-pointer"
          >
            <Check className="w-3 h-3" />
          </button>
          <button
            type="button"
            onClick={() => setEditingField(null)}
            className="p-0.5 bg-slate-200 text-slate-700 rounded hover:bg-slate-300 cursor-pointer text-[10px] px-1 font-sans"
          >
            esc
          </button>
        </span>
      );
    }

    return (
      <span 
        className={`hover:bg-yellow-50 hover:underline cursor-pointer transition deco-dotted group relative ${className}`}
        onClick={() => startEdit(section, text, id, index, fieldName)}
        title="Click to edit inline"
      >
        {text || <span className="text-slate-300 italic">click to add info</span>}
        <Edit3 className="w-2.5 h-2.5 text-slate-300 group-hover:text-blue-500 inline ml-1 transition opacity-0 group-hover:opacity-100 absolute -right-4 top-1" />
      </span>
    );
  };

  return (
    <div className="space-y-4" id="srb-resume-viewer-container">
      
      {/* Dynamic Action Buttons Toolbar */}
      <div className="bg-[#0a0a0a] border border-white/10 text-white p-3.5 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-md print:hidden animate-fade-in">
        <div className="flex items-center gap-2.5">
          <span className="shrink-0 w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          <div className="space-y-0.5">
            <p className="text-xs font-bold tracking-wide">
              Document State: <span className="text-emerald-400 font-mono">Tailored & ATS Ready</span>
            </p>
            <p className="text-[10px] text-slate-400 leading-none">
              💡 Hint: Click any section heading, contact item, or experience bullet directly on the page to live-edit!
            </p>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2 w-full sm:w-auto self-end sm:self-center">
          <button
            type="button"
            onClick={handleCopyToClipboard}
            className="flex-1 sm:flex-initial text-xs py-2 px-3 bg-white/5 hover:bg-white/10 text-slate-200 hover:text-white border border-white/10 rounded-lg flex items-center justify-center gap-1.5 font-semibold transition cursor-pointer"
          >
            {isCopied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Markdown</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="flex-1 sm:flex-initial text-xs py-2 px-3 bg-white/5 hover:bg-white/10 text-slate-200 hover:text-white border border-white/10 rounded-lg flex items-center justify-center gap-1.5 font-semibold transition cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print / Save PDF</span>
          </button>
          <button
            type="button"
            disabled={isDownloadingPdf}
            onClick={handleDownloadPdf}
            className={`flex-1 sm:flex-initial text-xs py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center justify-center gap-1.5 font-bold transition cursor-pointer shadow-md hover:shadow-lg ${
              isDownloadingPdf ? "opacity-75 cursor-not-allowed" : ""
            }`}
          >
            {isDownloadingPdf ? (
              <>
                <svg className="animate-spin h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span>Generating...</span>
              </>
            ) : (
              <>
                <FileDown className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </>
            )}
          </button>
        </div>
      </div>
 
      {/* Sheet Canvas formatted visually like an A4 page */}
      <div className="bg-white border border-white/10 shadow-2xl rounded-xl overflow-hidden print:border-none print:shadow-none print:rounded-none">
        
        {/* Printable Section Wrapper */}
        <div 
          id="srb-resume-printable-area"
          className={`p-10 md:p-14 min-h-[1120px] shadow-sm select-text ${style.container} ${style.bodyFont}`}
        >
          {/* Header Contact details */}
          <div className={style.header}>
            <h1 className={`text-2xl md:text-3xl font-bold tracking-tight text-slate-900 ${
              selectedTheme === "serif" ? "font-serif text-3xl font-normal" : ""
            }`}>
              <EditableText 
                text={resume.personalInfo.name} 
                valueKey="name" 
                section="personal" 
                fieldName="name" 
              />
            </h1>
            
            <div className={`flex flex-wrap items-center mt-3.5 gap-x-4 gap-y-1.5 text-xs text-slate-600 font-mono ${
              selectedTheme === "mono" ? "text-[10.5px]" : ""
            }`}>
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3 shrink-0 text-slate-400" />
                <EditableText text={resume.personalInfo.location} valueKey="location" section="personal" fieldName="location" />
              </span>
              <span className="flex items-center gap-1">
                <Phone className="w-3 h-3 shrink-0 text-slate-400" />
                <EditableText text={resume.personalInfo.phone} valueKey="phone" section="personal" fieldName="phone" />
              </span>
              <span className="flex items-center gap-1">
                <Mail className="w-3 h-3 shrink-0 text-slate-400" />
                <EditableText text={resume.personalInfo.email} valueKey="email" section="personal" fieldName="email" />
              </span>

              {resume.personalInfo.linkedin && (
                <span className="flex items-center gap-1">
                  <Linkedin className="w-3 h-3 shrink-0 text-slate-400" />
                  <EditableText text={resume.personalInfo.linkedin} valueKey="linkedin" section="personal" fieldName="linkedin" />
                </span>
              )}

              {resume.personalInfo.github && (
                <span className="flex items-center gap-1">
                  <Github className="w-3 h-3 shrink-0 text-slate-400" />
                  <EditableText text={resume.personalInfo.github} valueKey="github" section="personal" fieldName="github" />
                </span>
              )}

              {resume.personalInfo.website && (
                <span className="flex items-center gap-1">
                  <Globe className="w-3 h-3 shrink-0 text-slate-400" />
                  <EditableText text={resume.personalInfo.website} valueKey="website" section="personal" fieldName="website" />
                </span>
              )}
            </div>
          </div>

          {/* Professional summary */}
          {resume.professionalSummary && (
            <div>
              <div className={style.headingCol}>Professional Summary</div>
              <p className="leading-relaxed text-justify">
                <EditableText 
                  text={resume.professionalSummary} 
                  valueKey="professionalSummary" 
                  section="summary" 
                />
              </p>
            </div>
          )}

          {/* Skills Grid */}
          {resume.skills && resume.skills.length > 0 && (
            <div>
              <div className={style.headingCol}>Technical & Professional Core Skills</div>
              <div className="space-y-1.5">
                {resume.skills.map((s, idx) => (
                  <div key={idx} className="grid grid-cols-4 gap-2">
                    <div className="col-span-1 font-bold text-slate-950">
                      <EditableText 
                        text={s.category} 
                        valueKey={`skill-cat-${idx}`} 
                        section="skills-category" 
                        index={idx}
                      />
                    </div>
                    <div className="col-span-3 text-slate-700">
                      <EditableText 
                        text={s.skills.join(", ")} 
                        valueKey={`skill-tags-${idx}`} 
                        section="skills-tags" 
                        index={idx}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Work Experience */}
          {resume.experiences && resume.experiences.length > 0 && (
            <div>
              <div className={style.headingCol}>Work & Internship History</div>
              <div className="space-y-4">
                {resume.experiences.map((exp) => (
                  <div key={exp.id} className="space-y-1">
                    <div className="flex justify-between items-baseline font-bold text-slate-950">
                      <div>
                        <span className="text-[13px] hover:underline">
                          <EditableText text={exp.role} valueKey={`exp-role-${exp.id}`} section="experience" id={exp.id} fieldName="role" />
                        </span>
                        <span className="mx-1.5 text-slate-400 font-normal">|</span>
                        <span className="text-[12.5px] italic text-slate-800">
                          <EditableText text={exp.company} valueKey={`exp-company-${exp.id}`} section="experience" id={exp.id} fieldName="company" />
                        </span>
                      </div>
                      <div className="text-xs font-medium text-slate-600 font-mono">
                        <EditableText text={exp.startDate} valueKey={`exp-sd-${exp.id}`} section="experience" id={exp.id} fieldName="startDate" />
                        {" - "}
                        <EditableText text={exp.endDate} valueKey={`exp-ed-${exp.id}`} section="experience" id={exp.id} fieldName="endDate" />
                      </div>
                    </div>
                    <div className="text-[11px] text-slate-500 font-medium font-mono mb-1">
                      <EditableText text={exp.location} valueKey={`exp-loc-${exp.id}`} section="experience" id={exp.id} fieldName="location" />
                    </div>
                    <ul className="list-disc pl-5 space-y-1 text-slate-700">
                      {exp.bullets.map((bullet, bi) => (
                        <li key={bi} className="leading-relaxed">
                          <EditableText 
                            text={bullet} 
                            valueKey={`exp-bullet-${exp.id}-${bi}`} 
                            section="experience" 
                            id={exp.id} 
                            index={bi} 
                            fieldName="bullets" 
                          />
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {resume.projects && resume.projects.length > 0 && (
            <div>
              <div className={style.headingCol}>Key Projects</div>
              <div className="space-y-4">
                {resume.projects.map((proj) => (
                  <div key={proj.id} className="space-y-1">
                    <div className="flex justify-between items-baseline font-bold text-slate-950">
                      <div>
                        <span className="text-[13px]">
                          <EditableText text={proj.title} valueKey={`proj-title-${proj.id}`} section="project" id={proj.id} fieldName="title" />
                        </span>
                        <span className="mx-1.5 text-slate-400 font-normal">•</span>
                        <span className="text-xs font-mono text-slate-600 font-semibold">
                          <EditableText 
                            text={proj.technologies.join(", ")} 
                            valueKey={`proj-tech-${proj.id}`} 
                            section="project" 
                            id={proj.id} 
                            fieldName="technologies" 
                          />
                        </span>
                      </div>
                      <span className="text-xs italic text-slate-500 font-normal">
                        <EditableText text={proj.description} valueKey={`proj-desc-${proj.id}`} section="project" id={proj.id} fieldName="description" />
                      </span>
                    </div>
                    
                    <ul className="list-disc pl-5 space-y-1 text-slate-700">
                      {proj.bullets.map((bullet, bi) => (
                        <li key={bi} className="leading-relaxed">
                          <EditableText 
                            text={bullet} 
                            valueKey={`proj-bullet-${proj.id}-${bi}`} 
                            section="project" 
                            id={proj.id} 
                            index={bi} 
                            fieldName="bullets" 
                          />
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {resume.educations && resume.educations.length > 0 && (
            <div>
              <div className={style.headingCol}>Education & Credentials</div>
              <div className="space-y-3">
                {resume.educations.map((edu) => (
                  <div key={edu.id} className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-slate-950 text-[12.5px]">
                        <EditableText text={edu.degree} valueKey={`edu-deg-${edu.id}`} section="education" id={edu.id} fieldName="degree" />
                      </h4>
                      <div className="text-xs text-slate-800 italic mt-0.5">
                        <EditableText text={edu.institution} valueKey={`edu-inst-${edu.id}`} section="education" id={edu.id} fieldName="institution" />
                        {", "}
                        <span className="not-italic text-[11px] text-slate-500 font-mono">
                          <EditableText text={edu.location} valueKey={`edu-loc-${edu.id}`} section="education" id={edu.id} fieldName="location" />
                        </span>
                      </div>
                    </div>
                    <div className="text-right text-xs font-mono text-slate-600 font-semibold">
                      <div>
                        <EditableText text={edu.graduationDate} valueKey={`edu-date-${edu.id}`} section="education" id={edu.id} fieldName="graduationDate" />
                      </div>
                      {edu.gpaOrDetails && (
                        <div className="text-[10px] text-slate-500 mt-0.5">
                          <EditableText text={edu.gpaOrDetails} valueKey={`edu-gpa-${edu.id}`} section="education" id={edu.id} fieldName="gpaOrDetails" />
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Certifications */}
          {resume.certifications && resume.certifications.length > 0 && (
            <div>
              <div className={style.headingCol}>Licenses & Certifications</div>
              <ul className="list-disc pl-5 grid grid-cols-2 gap-x-4 gap-y-1 text-slate-700">
                {resume.certifications.map((cert, idx) => (
                  <li key={idx} className="leading-relaxed">
                    <EditableText 
                      text={cert} 
                      valueKey={`cert-${idx}`} 
                      section="certification" 
                      index={idx}
                    />
                  </li>
                ))}
              </ul>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
