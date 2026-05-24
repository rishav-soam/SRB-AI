export interface PersonalInfo {
  name: string;
  email: string;
  phone: string;
  location: string;
  linkedin?: string;
  github?: string;
  website?: string;
}

export interface WorkExperience {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  bullets: string[];
}

export interface Project {
  id: string;
  title: string;
  technologies: string[];
  description: string;
  bullets: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  location: string;
  graduationDate: string;
  gpaOrDetails?: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface UserProfile {
  personalInfo: PersonalInfo;
  experiences: WorkExperience[];
  projects: Project[];
  educations: Education[];
  skills: SkillCategory[];
  certifications?: string[];
}

export interface TailoredResume {
  personalInfo: PersonalInfo;
  professionalSummary: string;
  skills: SkillCategory[];
  experiences: WorkExperience[];
  projects: Project[];
  educations: Education[];
  certifications?: string[];
}

export interface ATSAnalysis {
  matchScore: number;
  unlockedTitle: string; // Tailored Job Title Match
  matchedKeywords: string[];
  missingKeywords: string[];
  actionVerbsCountValue: number;
  verbsList: string[];
  whyThisWillWorkReasoning: string;
  interviewPrepTips: string[];
}

export interface ResumeGenerationResponse {
  tailoredResume: TailoredResume;
  atsAnalysis: ATSAnalysis;
}

export type ThemeStyle = "serif" | "sans" | "swiss" | "mono";
