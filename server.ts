import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Lazy initializer for the Gemini API helper to avoid startup crashes if key is unset
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is missing. Please set it via Settings > Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// API endpoint to analyze a job description and generate/tailor a resume
app.post("/api/generate-resume", async (req, res) => {
  try {
    const { userProfile, jobDescription, instructions, mode } = req.body;

    if (!userProfile) {
      return res.status(400).json({ error: "Missing userProfile" });
    }
    if (!jobDescription || jobDescription.trim().length === 0) {
      return res.status(400).json({ error: "Missing or empty jobDescription" });
    }

    const ai = getGeminiClient();
    const isSimpleMode = mode === "simple";

    let systemInstruction = `You are "SRB AI" — an elite, highly optimized Smart Resume Builder and Applicant Tracking System (ATS) expert.
Your goal is to tailor the applicant's resume to match a specific job description.

Follow these strict ATS-optimization laws:
1. Mirror the job's natural keywords, technology stacks, and industry-standard taxonomy.
2. Formulate 3-5 high-impact bullet points for each work experience starting with strong action verbs (e.g., Spearheaded, Engineered, Overhauled, Optimized, Integrated) and following the Google X-Y-Z formula: "Accomplished [X] as measured by [Y], by doing [Z]" where possible.
3. Keep the education and credentials accurate to what the user provided, but clean and well-arranged.
4. If specified user data does not fit exactly, adapt names/titles slightly to sound professional and relevant, but never lie or invent false degrees.
5. Provide a calculated matchScore (0-100) based on exact keyword intersections, job requirements compatibility, and structural rigor.
6. Provide list of matchedKeywords and missingKeywords (important technologies/practices mentioned in the JD but not found in user's profile, helping the user understand skill gaps).
7. Create an extensive list of relevant action verbs used in the tailored resume.
8. Explain under "Why This Will Work" with specific strategic choices: why terms were placed where they are, what search filters this targets, and general hiring manager advice.
9. Write a comprehensive list of customized interview preparation questions & strategies specifically for this job description and this tailored resume.`;

    if (isSimpleMode) {
      systemInstruction += `

FAST-DRAFT / SIMPLE MODE ADDITIONAL LAWS:
The user has requested FULL DRAFT GENERATION because they want a simple setup where they do not manually enter previous work history, projects, or educations.
1. You MUST fully generate and synthesize clean, realistic, and highly professional work experiences (2 items), technical projects (2 items), and educational profile (1 benchmark item, like BS Computer Science, BS Info Systems, or BA Media Communications, depending on the job description) matching the target job or internship level.
2. For generated experience: use standard common tech company placeholders or standard industry firms and construct highly specific bullet points utilizing core tools and systems mentioned in the Job Description. Include realistic quantitative metrics (e.g. "improved scalability by 24%", "managed $15k campaign budgets").
3. Use the manually provided candidate personalInfo blocks EXACTLY as provided. Do not invent a different name, email, or contact details than those specified in userProfile.personalInfo.`;
    }

    let promptMessage = "";
    if (isSimpleMode) {
      promptMessage = `Please FULLY CONSTRUCT and draft a perfect, professional resume based on the following Target Job Description and the candidate's custom personal info.

TARGET JOB DESCRIPTION:
----------------------
${jobDescription}
----------------------

CANDIDATE MANUAL CONTACT INFO:
----------------------
${JSON.stringify(userProfile?.personalInfo || {}, null, 2)}
----------------------

ADDITIONAL SKILLS / DIRECTIVES FOR GENERATION (if any):
----------------------
${instructions || "None"}
----------------------

Because the candidate is in Fast-Draft Mode, you are the chief writer. Create:
1. A punchy, 2-3 line Professional Summary tailored to this job title.
2. Categorized Skills based exactly on the requirements in the JD.
3. Two realistic, highly descriptive Work History items containing 3-4 bullets each following the Google X-Y-Z formula. Use realistic startup or mid-sized company names.
4. Two high-impact Technical/Role Projects with bullet achievements demonstrating practical competency in the JD's key stacks.
5. One plausible and relevant higher education item (e.g. University in the candidate's general region, with graduation year 2023 or 2024, or expected 2025/2026 for internships).

Output all of this inside the tailoredResume structure, and provide a full atsAnalysis report. Maintain perfect JSON structure.`;
    } else {
      promptMessage = `Please optimize this resume profile for the following Job Description.

TARGET JOB DESCRIPTION:
----------------------
${jobDescription}
----------------------

APPLICANT ORIGINAL PROFILE:
----------------------
${JSON.stringify(userProfile, null, 2)}
----------------------

ADDITIONAL USER INSTRUCTIONS (if any):
----------------------
${instructions || "None"}
----------------------

Analyze both objects carefully. Tailor the Professional Summary (should be 2-3 lines of pure punchy resume content matching title and goals), re-order and structure Skills to prioritize the most important tools in the JD, rewrite Experience and Projects bullet points to emphasize relative tasks in the JD (weaving in metrics and active achievements), correct any format issues, and output a perfect tailored resume and comprehensive ATS audit in the requested JSON structure.`;
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: promptMessage,
      config: {
        systemInstruction,
        temperature: 0.2, // low temperature for precise, professional results
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            tailoredResume: {
              type: Type.OBJECT,
              properties: {
                personalInfo: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    email: { type: Type.STRING },
                    phone: { type: Type.STRING },
                    location: { type: Type.STRING },
                    linkedin: { type: Type.STRING },
                    github: { type: Type.STRING },
                    website: { type: Type.STRING },
                  },
                  required: ["name", "email", "phone", "location"]
                },
                professionalSummary: { type: Type.STRING },
                skills: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      category: { type: Type.STRING },
                      skills: { type: Type.ARRAY, items: { type: Type.STRING } }
                    },
                    required: ["category", "skills"]
                  }
                },
                experiences: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING },
                      company: { type: Type.STRING },
                      role: { type: Type.STRING },
                      location: { type: Type.STRING },
                      startDate: { type: Type.STRING },
                      endDate: { type: Type.STRING },
                      bullets: { type: Type.ARRAY, items: { type: Type.STRING } }
                    },
                    required: ["company", "role", "startDate", "endDate", "bullets"]
                  }
                },
                projects: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING },
                      title: { type: Type.STRING },
                      technologies: { type: Type.ARRAY, items: { type: Type.STRING } },
                      description: { type: Type.STRING },
                      bullets: { type: Type.ARRAY, items: { type: Type.STRING } }
                    },
                    required: ["title", "technologies", "bullets"]
                  }
                },
                educations: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING },
                      institution: { type: Type.STRING },
                      degree: { type: Type.STRING },
                      location: { type: Type.STRING },
                      graduationDate: { type: Type.STRING },
                      gpaOrDetails: { type: Type.STRING }
                    },
                    required: ["institution", "degree", "graduationDate"]
                  }
                },
                certifications: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING }
                }
              },
              required: ["personalInfo", "professionalSummary", "skills", "experiences", "projects", "educations"]
            },
            atsAnalysis: {
              type: Type.OBJECT,
              properties: {
                matchScore: { type: Type.INTEGER },
                unlockedTitle: { type: Type.STRING },
                matchedKeywords: { type: Type.ARRAY, items: { type: Type.STRING } },
                missingKeywords: { type: Type.ARRAY, items: { type: Type.STRING } },
                actionVerbsCountValue: { type: Type.INTEGER },
                verbsList: { type: Type.ARRAY, items: { type: Type.STRING } },
                whyThisWillWorkReasoning: { type: Type.STRING },
                interviewPrepTips: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: [
                "matchScore", 
                "unlockedTitle", 
                "matchedKeywords", 
                "missingKeywords", 
                "actionVerbsCountValue", 
                "verbsList", 
                "whyThisWillWorkReasoning", 
                "interviewPrepTips"
              ]
            }
          },
          required: ["tailoredResume", "atsAnalysis"]
        }
      }
    });

    const parsedData = JSON.parse(response.text || "{}");
    return res.json(parsedData);

  } catch (error: any) {
    console.error("Error generating tailored resume:", error);
    const errorMessage = error.message || String(error);
    const isApiKeyIssue = errorMessage.includes("GEMINI_API_KEY") || 
                          errorMessage.includes("API_KEY") || 
                          errorMessage.includes("API key not valid") ||
                          errorMessage.includes("API key is required");
    
    return res.status(500).json({ 
      error: "Failed to optimize resume with Gemini AI.", 
      details: errorMessage,
      isApiKeyIssue
    });
  }
});

// Setup web server serving development or production build
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[SRB Server] Running at http://localhost:${PORT}`);
  });
}

startServer();
