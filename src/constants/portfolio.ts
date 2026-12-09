// Portfolio constants - All portfolio data in one place

export interface Author {
  _id: string;
  name: string;
  initials: string;
  avatar?: {
    asset?: {
      url?: string;
    };
  };
  description?: any[];
  summary?: any[];
  location?: string;
  skills?: string[];
  skillCategories?: {
    category: string;
    items: string[];
  }[];
  resumeUrl?: string;
  social?: {
    github?: string;
    linkedin?: string;
    twitter?: string;
    youtube?: string;
    email?: string;
  };
}

export interface WorkExperience {
  _id: string;
  company: string;
  title: string;
  logo?: {
    asset?: {
      url?: string;
    };
  };
  location?: string;
  startDate: string;
  endDate?: string;
  description?: any[];
  url?: string;
}

export interface Education {
  _id: string;
  school: string;
  degree: string;
  logo?: {
    asset?: {
      url?: string;
    };
  };
  startDate: string;
  endDate: string;
  url?: string;
}

export interface Project {
  _id: string;
  title: string;
  description: any[];
  startDate?: string;
  endDate?: string;
  technologies?: string[];
  image?: {
    asset?: {
      url?: string;
    };
  };
  video?: string;
  links?: {
    title: string | null;
    url: string | null;
    type: string | null;
  }[];
}

// Portfolio data
export const AUTHOR: Author = {
  _id: "author-1",
  name: "Shehzad Akhtar",
  initials: "SA",
  avatar: {
    asset: {
      url: "/avatar.png",
    },
  },
  description: [
    {
      _type: "block",
      children: [
        {
          _type: "span",
          text: "Full Stack Developer | AI Engineer | Project Manager",
        },
      ],
    },
  ],
  summary: [
    {
      _type: "block",
      children: [
        {
          _type: "span",
          text: "Full Stack Developer, AI Engineer, and Project Manager with 3+ years of experience. I build production web applications with React and Next.js, engineer AI systems including RAG chatbots and n8n automations with WhatsApp Cloud API alerts, and led a cross-functional team of 15-18 delivering SCAI (seocontent.ai), a live AI SaaS with real users, through Agile/Scrum sprint planning, stand-ups, and stakeholder management.",
        },
      ],
    },
  ],
  location: "Pakistan",
  skills: [
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Tailwind CSS",
    "n8n",
    "Node.js",
    "Python",
    "Agile/Scrum",
    "Project Management",
    "API Integration",
    "Git",
  ],
  skillCategories: [
    {
      category: "Frontend",
      items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
    },
    {
      category: "Backend & Tools",
      items: [
        "Node.js",
        "Python",
        "PostgreSQL",
        "Supabase",
        "REST APIs",
        "API Integration",
        "Git",
        "Postman",
      ],
    },
    {
      category: "AI & Automation",
      items: [
        "RAG",
        "Embeddings",
        "pgvector",
        "Groq",
        "Google Gemini",
        "n8n",
        "WhatsApp Cloud API",
        "Prompt Engineering",
        "Document Processing",
        "Webhooks",
      ],
    },
    {
      category: "Project Management",
      items: [
        "Agile/Scrum",
        "Sprint Planning",
        "Stakeholder Management",
        "Team Leadership",
        "QA & Deployment",
        "Technical Documentation",
        "Trello",
        "Airtable",
      ],
    },
  ],
  resumeUrl: "/resumes/Shehzad_Akhtar_resume.pdf",
  social: {
    github: "https://github.com/shehz-max",
    linkedin: "https://www.linkedin.com/in/shehzad-akhter-dev",
    email: "shehzad.akhtar124@gmail.com",
  },
};

export const WORK_EXPERIENCE: WorkExperience[] = [
  {
    _id: "work-0",
    company: "Self-employed",
    title: "Freelance Full-Stack Developer",
    location: "Remote",
    startDate: "Nov 2025",
    endDate: "Present",
    description: [
      {
        _type: "block",
        children: [
          {
            _type: "span",
            text: "Building production web applications and AI systems for clients: RAG chatbots, n8n automations with WhatsApp Cloud API alerts, and client websites. Recent work includes ClauseGuard, AI ATS Resume, SEO Sentinel, and Nexus.",
          },
        ],
      },
    ],
  },
  {
    _id: "work-1",
    company: "White Label Resell Company",
    title: "Project Manager",
    location: "Remote",
    startDate: "Dec 2024",
    endDate: "Oct 2025",
    url: "https://seocontent.ai",
    description: [
      {
        _type: "block",
        children: [
          {
            _type: "span",
            text: "Promoted from first frontend developer to project manager. Led a cross-functional team of 15-18 delivering SCAI (seocontent.ai), a live AI SaaS with real users. Ran sprint planning, daily stand-ups and retrospectives; owned stakeholder updates, escalations, QA and deployment checkpoints. Led 15-18 person team \u00b7 Live AI SaaS (SCAI) \u00b7 Sprints, stand-ups, stakeholder delivery.",
          },
        ],
      },
    ],
  },
  {
    _id: "work-1b",
    company: "White Label Resell Company",
    title: "Frontend Developer",
    location: "Remote",
    startDate: "Mar 2024",
    endDate: "Dec 2024",
    description: [
      {
        _type: "block",
        children: [
          {
            _type: "span",
            text: "Built responsive user interfaces for the SCAI platform with React and Next.js, integrating backend APIs with the development team before moving into the project manager role.",
          },
        ],
      },
    ],
  },
  {
    _id: "work-3",
    company: "CYPHION Technologies",
    title: "Web Development Intern",
    location: "Remote",
    startDate: "Mar 2023",
    endDate: "Aug 2023",
    description: [
      {
        _type: "block",
        children: [
          {
            _type: "span",
            text: "Designed and coded responsive websites using HTML, CSS, JavaScript, and modern frameworks. Contributed to CMS development with focus on automated content management.",
          },
        ],
      },
    ],
  },
  {
    _id: "work-4",
    company: "Self-Employed",
    title: "Freelance Frontend Developer",
    location: "Remote",
    startDate: "2022",
    endDate: "2023",
    description: [
      {
        _type: "block",
        children: [
          {
            _type: "span",
            text: "Developed responsive web applications for diverse clients, building the frontend foundations that later grew into full-stack and AI work.",
          },
        ],
      },
    ],
  },
];

export const EDUCATION: Education[] = [
  {
    _id: "edu-1",
    school: "COMSATS University Islamabad",
    degree: "Bachelor of Software Engineering",
    startDate: "2020",
    endDate: "2024",
    logo: {
      asset: {
        url: "",
      },
    },
  },
];

export const AI_PROJECTS: Project[] = [
  {
    _id: "ai-scai",
    title: "SCAI \u2014 SEO Content AI",
    description: [
      {
        _type: "block",
        children: [
          {
            _type: "span",
            text: "Live AI SaaS for SEO content generation with real users. I joined as the first frontend developer and was promoted to project manager, leading a cross-functional team of 15-18 through sprint planning, stand-ups, QA, and deployment checkpoints to ship and grow the platform.",
          },
        ],
      },
    ],
    technologies: ["Next.js", "AI SaaS", "Team Leadership", "Agile/Scrum"],
    image: {
      asset: {
        url: "/projects/scai-seocontent.jpg",
      },
    },
    links: [
      {
        title: "Live Site",
        url: "https://seocontent.ai",
        type: "demo",
      },
    ],
  },
  {
    _id: "project-2",
    title: "ClauseGuard",
    description: [
      {
        _type: "block",
        children: [
          {
            _type: "span",
            text: "AI contract analysis platform built on a RAG pipeline: upload a PDF or DOCX contract, the document is chunked and embedded with Gemini embeddings, stored in Supabase pgvector, and analyzed with a Groq LLM. Includes clause risk review, plain-English summaries, and an AI Copilot Chat grounded in the uploaded document.",
          },
        ],
      },
    ],
    technologies: [
      "Next.js",
      "RAG",
      "Gemini Embeddings",
      "Supabase pgvector",
      "Groq",
    ],
    image: {
      asset: {
        url: "/projects/ai-ats-resume.png",
      },
    },
    links: [
      {
        title: "GitHub",
        url: "https://github.com/shehz-max/Clause-Guard.git",
        type: "code",
      },
      {
        title: "Live Demo",
        url: "https://clause-guard-rho.vercel.app/",
        type: "demo",
      },
    ],
  },
  {
    _id: "ai-n8n-lead",
    title: "Lead Automation \u2014 AI Qualification + WhatsApp Alert",
    description: [
      {
        _type: "block",
        children: [
          {
            _type: "span",
            text: "n8n workflow that captures leads by webhook, qualifies them with a Groq AI score, tier, and spam check, saves qualified leads, and sends an instant WhatsApp alert to the owner via the official WhatsApp Cloud API. In end-to-end tests a hot lead scored 90/100 while spam was filtered out with no alert sent.",
          },
        ],
      },
    ],
    technologies: ["n8n", "Groq", "WhatsApp Cloud API", "Webhooks"],
    image: {
      asset: {
        url: "/projects/n8n-lead-automation.png",
      },
    },
    video: "/videos/n8n-lead-automation-demo.mp4",
    links: [
      {
        title: "Watch Demo",
        url: "/videos/n8n-lead-automation-demo.mp4",
        type: "video",
      },
    ],
  },
  {
    _id: "ai-n8n-email",
    title: "AI Email Assistant \u2014 Human Approval",
    description: [
      {
        _type: "block",
        children: [
          {
            _type: "span",
            text: "n8n workflow that drafts grounded email replies using Gemini-embedding RAG over a knowledge base, then asks the owner to approve or reject from WhatsApp. Approved replies are sent; rejected drafts are logged and discarded. Both the Approve and Reject paths were verified live.",
          },
        ],
      },
    ],
    technologies: ["n8n", "Gemini RAG", "Human-in-the-Loop", "WhatsApp Cloud API"],
    image: {
      asset: {
        url: "/projects/n8n-ai-email-assistant.png",
      },
    },
    video: "/videos/n8n-ai-email-assistant-demo.mp4",
    links: [
      {
        title: "Watch Demo",
        url: "/videos/n8n-ai-email-assistant-demo.mp4",
        type: "video",
      },
    ],
  },
  {
    _id: "ai-n8n-doc",
    title: "Document Processing \u2014 Invoice Extraction",
    description: [
      {
        _type: "block",
        children: [
          {
            _type: "span",
            text: "n8n workflow that takes in documents, extracts structured invoice data with Groq, saves the expense record, and sends a WhatsApp summary. In testing, sample invoice INV-2026-1187 was extracted exactly: vendor, date, 4 line items, and a total of $2,984.97.",
          },
        ],
      },
    ],
    technologies: ["n8n", "Groq", "Document AI", "WhatsApp Cloud API"],
    image: {
      asset: {
        url: "/projects/n8n-document-processing.png",
      },
    },
    video: "/videos/n8n-document-processing-demo.mp4",
    links: [
      {
        title: "Watch Demo",
        url: "/videos/n8n-document-processing-demo.mp4",
        type: "video",
      },
    ],
  },
  {
    _id: "project-4",
    title: "AI ATS Resume",
    description: [
      {
        _type: "block",
        children: [
          {
            _type: "span",
            text: "AI-powered resume optimizer that helps job seekers beat Applicant Tracking Systems. Upload your resume, paste a job description, and get an ATS compatibility score, missing keyword suggestions, and a downloadable ATS-friendly resume.",
          },
        ],
      },
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "AI", "React"],
    image: {
      asset: {
        url: "/projects/taskflow-ai.png",
      },
    },
    links: [
      {
        title: "GitHub",
        url: "https://github.com/shehz-max/ai-ats-resume.git",
        type: "code",
      },
      {
        title: "Live Demo",
        url: "https://ai-ats-resume.vercel.app/",
        type: "demo",
      },
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    _id: "project-1",
    title: "SEO Sentinel",
    description: [
      {
        _type: "block",
        children: [
          {
            _type: "span",
            text: "AI-powered spam score & domain authority checker. Analyze any website's spam risk, Domain Authority (DA), and Page Authority (PA) using MOZ API data. Features bulk analysis for up to 50 websites, detailed toxicity reports, and actionable SEO insights.",
          },
        ],
      },
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "MOZ API", "React"],
    image: {
      asset: {
        url: "/projects/seo-sentinel.png",
      },
    },
    links: [
      {
        title: "GitHub",
        url: "https://github.com/shehz-max/seo-sentinel.git",
        type: "code",
      },
      {
        title: "Live Demo",
        url: "https://seo-sentinel-rose.vercel.app/",
        type: "demo",
      },
    ],
  },
  {
    _id: "project-3",
    title: "Nexus",
    description: [
      {
        _type: "block",
        children: [
          {
            _type: "span",
            text: "No-code workflow automation platform that connects your apps and automates repetitive tasks. Build multi-step automations with a visual drag-and-drop builder and connect the tools your team already uses.",
          },
        ],
      },
    ],
    technologies: ["React", "TypeScript", "Tailwind CSS", "Node.js", "Vite"],
    image: {
      asset: {
        url: "/projects/project-1.webp",
      },
    },
    links: [
      {
        title: "GitHub",
        url: "https://github.com/shehz-max/Nexus.git",
        type: "code",
      },
      {
        title: "Live Demo",
        url: "https://nexus-alpha-gray-56.vercel.app/",
        type: "demo",
      },
    ],
  },
];

export interface ClientWebsite {
  _id: string;
  title: string;
  description: string;
  url: string;
  technologies?: string[];
}

export const CLIENT_WEBSITES: ClientWebsite[] = [
  {
    _id: "client-zubis",
    title: "Zubis Nursery",
    description: "Client website for a plant nursery business.",
    url: "https://www.zubisnursery.com",
    technologies: ["Next.js", "Client Website"],
  },
  {
    _id: "client-buraq",
    title: "Buraq School & College",
    description: "Client website for an education institute.",
    url: "https://buraqsc.edu.pk",
    technologies: ["Next.js", "Client Website"],
  },
  {
    _id: "client-bid-dimension",
    title: "Bid Dimension",
    description: "Client web platform for bid and project workflows.",
    url: "https://bid-dimension.vercel.app",
    technologies: ["Next.js", "Client Website"],
  },
  {
    _id: "client-impressions",
    title: "Impressions Perfumes",
    description: "Client e-commerce website for a perfume brand.",
    url: "https://impressionsperfumes.com",
    technologies: ["Next.js", "E-commerce"],
  },
  {
    _id: "client-odisian",
    title: "ODISIAN \u2014 Cyber-Ranger",
    description: "Product page for a Next.js sneaker e-commerce experience.",
    url: "https://odisian.vercel.app/product/cyber-ranger",
    technologies: ["Next.js", "E-commerce"],
  },
];
