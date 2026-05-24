import { UserProfile } from "../types";

export interface SampleJob {
  title: string;
  company: string;
  description: string;
}

export const SAMPLE_PROFILES: Record<string, UserProfile> = {
  software_engineer: {
    personalInfo: {
      name: "Alex Rivera",
      email: "alex.rivera@gmail.com",
      phone: "+1 (555) 019-2834",
      location: "Austin, TX",
      linkedin: "linkedin.com/in/alex-rivera-dev",
      github: "github.com/alexrivera",
      website: "alexrivera.dev"
    },
    experiences: [
      {
        id: "exp-1",
        company: "ByteWave Tech",
        role: "Software Developer",
        location: "Austin, TX",
        startDate: "Jun 2024",
        endDate: "Present",
        bullets: [
          "Worked on the main web application product using React, TypeScript, and Tailwind, making it faster and resolving bugs.",
          "Wrote a back-end node API wrapper to connect with external payment systems, allowing transaction processing.",
          "Improved database queries, making pages load slightly faster than before.",
          "Wrote unit tests using Jest to reduce deployment regressions and build errors."
        ]
      },
      {
        id: "exp-2",
        company: "Innovate Labs",
        role: "Junior Developer Intern",
        location: "Houston, TX",
        startDate: "Sep 2023",
        endDate: "May 2024",
        bullets: [
          "Learned Node.js and helped build internal reporting scripts using database tables.",
          "Partnered with senior engineers to implement UI designs into fully functional HTML/CSS templates.",
          "Participated in agile ceremonies such as sprint reviews and backlog refinement sessions."
        ]
      }
    ],
    projects: [
      {
        id: "proj-1",
        title: "TaskGrid - Collaborative Board",
        technologies: ["React", "Express.js", "Socket.io", "MongoDB"],
        description: "A drag and drop project coordination application mimicking Trello, allowing real-time status updates across clients.",
        bullets: [
          "Developed core visual drag-and-drop mechanics using React DnD library, resulting in intuitive card updates.",
          "Created server state synchronization endpoints in Node Express and optimized collection lookups.",
          "Hosted backend server on Render and front-end on Netlify, setting up a continuous deployment pipeline."
        ]
      }
    ],
    educations: [
      {
        id: "edu-1",
        institution: "University of Texas at Austin",
        degree: "B.S. in Computer Science",
        location: "Austin, TX",
        graduationDate: "May 2024",
        gpaOrDetails: "GPA: 3.78/4.00, Dean's List, Member of UT Computer Science Association"
      }
    ],
    skills: [
      {
        category: "Languages",
        skills: ["JavaScript", "TypeScript", "Python", "SQL", "C++", "HTML/CSS"]
      },
      {
        category: "Frameworks & Libraries",
        skills: ["React.js", "Express.js", "Next.js", "Tailwind CSS", "Node.js", "Jest"]
      },
      {
        category: "Tools & Clouds",
        skills: ["Git", "GitHub", "MongoDB", "PostgreSQL", "AWS (S3)", "Docker", "Figma"]
      }
    ],
    certifications: [
      "AWS Certified Cloud Practitioner (2025)",
      "React Native Deep Dive Course Certification"
    ]
  },
  marketing_intern: {
    personalInfo: {
      name: "Taylor Chen",
      email: "taylorchen@gmail.com",
      phone: "+1 (555) 014-9382",
      location: "New York, NY",
      linkedin: "linkedin.com/in/taylor-chen-marketing",
      github: "",
      website: "taylordigital.myportfolio.com"
    },
    experiences: [
      {
        id: "exp-1",
        company: "Scribe Media Co.",
        role: "Social Media Strategist Assistant",
        location: "New York, NY",
        startDate: "Feb 2025",
        endDate: "Present",
        bullets: [
          "Created graphics and copy for Instagram, LinkedIn and TikTok channels to support branding efforts.",
          "Helped schedule updates and monitored direct messages to build general reader communication.",
          "Prepared spreadsheet reports compiling likes, shares, and follower growth count for monthly stakeholder reviews."
        ]
      },
      {
        id: "exp-2",
        company: "Stark Retail Group",
        role: "Sales Associate",
        location: "Brooklyn, NY",
        startDate: "Jun 2023",
        endDate: "Jan 2025",
        bullets: [
          "Helped customers select matching apparel, keeping customer satisfaction scores high.",
          "Maintained and cataloged daily warehouse stock levels, correcting database inventory mismatch issues.",
          "Managed checkout counter operations, accurately balancing high-volume register spreadsheets every evening."
        ]
      }
    ],
    projects: [
      {
        id: "proj-1",
        title: "Campus Wave Newsletter",
        technologies: ["Mailchimp", "Canva", "Google Analytics"],
        description: "An student-led weekly digest highlighting campus events, student entrepreneurship, and local New York food spots.",
        bullets: [
          "Curated content schedules and wrote weekly articles, growing recipient database through creative referral tactics.",
          "Designed visually structured templates in Canva resulting in clear layouts that readers appreciated.",
          "Analyzed open rate reports using Mailchimp widgets to decide prime dispatch times."
        ]
      }
    ],
    educations: [
      {
        id: "edu-1",
        institution: "New York University",
        degree: "B.A. in Media, Culture, and Communication",
        location: "New York, NY",
        graduationDate: "May 2026 (Expected)",
        gpaOrDetails: "GPA: 3.62/4.00, Vice President of NYU Marketing Club"
      }
    ],
    skills: [
      {
        category: "Core Competencies",
        skills: ["Social Media Management", "Content Writing", "Copywriting", "Market Research", "Email Campaigns"]
      },
      {
        category: "Software & Analytic Tools",
        skills: ["Canva", "Mailchimp", "Buffer", "Google Analytics", "MS Excel", "Asana", "Figma"]
      },
      {
        category: "Languages",
        skills: ["English (Native)", "Mandarin (Conversational)"]
      }
    ]
  }
};

export const SAMPLE_JOBS: SampleJob[] = [
  {
    title: "Full Stack Engineer (React/TypeScript)",
    company: "CloudCore Systems",
    description: `About the Role:
CloudCore Systems is looking for a Software Engineer to help accelerate our dashboard and control systems. You'll build responsive client interfaces using React and write reliable Express endpoints to support server operations. 

Requirements:
- 1-2 years of software engineering experience or stellar internship records.
- Solid familiarity with TypeScript, Node.js, and API development with Express.
- Strong knowledge of layout technologies, modern CSS systems (specifically Tailwind CSS), and responsive design.
- Experience writing standard unit tests to prevent issues in production repositories.
- Experience with key-value data stores or relational databases like PostgreSQL/MongoDB.
- Excellent communication skills and willingness to collaborate closely in sprint ceremonies.`
  },
  {
    title: "Junior Growth Marketer & Content Specialist",
    company: "Nectar SaaS",
    description: `Position Description:
Nectar is seeking a Junior Growth Marketer to drive brand awareness and operate our core digital communications. You will oversee custom content calendars and newsletters, run email campaigns via Mailchimp, and create engaging social media collateral.

Key Responsibilities:
- Design, write, and deploy beautiful marketing templates using Canva.
- Manage weekly digital newsletters, using A/B testing methods to optimize click rates and email open benchmarks.
- Collect growth metrics across campaigns, building structured Excel reports and analyzing traffic with Google Analytics.
- Collaborate with product designers on brand messaging, ensuring voice alignments.`
  }
];
