import { profile } from "./profile";

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface AffiliationItem {
  id: string;
  name: string;
  role: string;
  logoType: "kvon" | "srm" | "glasgow" | "google" | "ibm" | "school";
}

export interface CaseStudySection {
  step: string;
  title: string;
  body: string;
}

export interface WorkItem {
  id: string;
  slug: string;
  index: string;
  kind: "Project" | "Research";
  organization: string;
  title: string;
  description: string;
  tags: string[];
  year: string;
  status?: string;
  role?: string;
  href: string;
  githubUrl?: string;
  demoUrl?: string;
  previewTheme: "sentiment" | "gitsum" | "robotics" | "speech";
  metrics: { label: string; value: string }[];
  details: string[];
  sections: CaseStudySection[];
}

export interface DomainItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  visualType: "ml" | "robotics" | "speech" | "genai";
  imageUrl: string;
  prefillMessage: string;
}

export interface SkillPillar {
  id: string;
  title: string;
  subtitle: string;
  comfort: string;
  comfortPct: number;
  iconName: "code" | "layers" | "brain" | "server" | "wrench";
  image: string;
  blendMode: "transparent" | "fade";
  items: string[];
  toolIds: string[];
}

export interface StackTool {
  id: string;
  name: string;
  category: string;
}

export interface CourseworkItem {
  id: string;
  title: string;
  category: string;
  thumbImage: string;
  isTransparentLogo?: boolean;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: string;
  date: string;
  image: string;
  thumbImage: string;
}

export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  summary: string;
  status: string;
}

export interface TimelineEntry {
  id: string;
  type: "Experience" | "Voluntary";
  title: string;
  organization: string;
  shortOrg: string;
  location: string;
  period: string;
  dateStamp: string;
  isCurrent?: boolean;
  meta?: string;
  logoType: "kvon" | "apna-ghar";
  visualTheme: "kvon" | "apna-ghar";
  highlights: string[];
}

export interface RecommendationItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
}

export const siteContent = {
  seo: {
    title: "Yuvan Jain — Full Stack Developer",
    description: `${profile.degree} student at ${profile.college}. ${profile.role}.`,
    url: "http://localhost:3000",
    siteName: profile.name,
    locale: "en_US",
  },

  personSchema: {
    name: profile.name,
    jobTitle: profile.role,
    alumniOf: profile.college,
    sameAs: [profile.github, profile.linkedin],
  },

  brand: {
    name: profile.name,
    shortWordmark: "YJ",
    initials: "YJ",
    copyrightYear: "2026",
  },

  nav: {
    links: [
      { label: "Projects", href: "/#projects" },
      { label: "Experience", href: "/#experience" },
      { label: "Skills", href: "/#skills" },
    ] satisfies NavLinkItem[],
    ctaLabel: "Let's talk",
    ctaHref: "/#contact",
  },

  hero: {
    eyebrow: "Student · Developer · Problem solver",
    headlineLine1: "Curious by nature.",
    headlineAccent: "Driven by code.",
    subtitle: "Full Stack Developer and aspiring Software Engineer studying B.Tech CSE at Poornima College of Engineering.",
    primaryCta: { label: "Get in touch", href: "#contact" },
    secondaryCta: {
      label: "View projects",
      hoverLabel: "Explore",
      href: "#projects",
    },
    telemetryLeft: "SYS // DSA · FULL STACK · GENAI",
    telemetryRight: "POORNIMA · JAIPUR",
    githubUrl: profile.github,
    linkedinUrl: profile.linkedin,
    availabilityNote: "Aspiring Software Engineer · Class of 2028",
  },

  affiliations: {
    eyebrow: "Affiliations & Credentials",
    headingLead: "Where I've",
    headingAccent: "worked and studied.",
    items: [
      { id: "poornima", name: "Poornima College", role: "B.Tech CSE · CGPA 8.54", logoType: "school" },
      { id: "astonous", name: "Astonous", role: "Full Stack Developer Intern", logoType: "kvon" },
    ] satisfies AffiliationItem[],
  },

  projects: {
    eyebrow: "Selected projects & research",
    heading: "Built end to end,",
    headingAccent: "grounded in research.",
    archiveCta: "View all projects",
    items: [
  {
    "id": "ai-resume-analyzer",
    "slug": "ai-resume-analyzer",
    "index": "01",
    "kind": "Project",
    "organization": "React · Node · Gemini",
    "title": "AI Resume Analyzer",
    "description": "Full-stack AI-powered resume analyzer with secure authentication, skill extraction and resume scoring.",
    "tags": [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Gemini API",
      "JWT"
    ],
    "year": "2026",
    "role": "Developer",
    "href": "/projects/ai-resume-analyzer",
    "githubUrl": "https://github.com/yuvanjain1206/ai-resume-analyzer",
    "previewTheme": "sentiment",
    "metrics": [
      {
        "label": "Stack",
        "value": "React · Node · Gemini"
      }
    ],
    "details": [
      "Resume upload, AI-based skill extraction and resume scoring.",
      "Personalized feedback and missing skills using Gemini API.",
      "Responsive dashboard for analysis and report management."
    ],
    "sections": [
      {
        "step": "01",
        "title": "Overview",
        "body": "Full-stack AI-powered resume analyzer with secure authentication, skill extraction and resume scoring."
      }
    ]
  },
  {
    "id": "pastevault",
    "slug": "pastevault",
    "index": "02",
    "kind": "Project",
    "organization": "React · Redux Toolkit",
    "title": "PasteVault",
    "description": "Pastebin-style app to create, edit, search, copy, share and delete text pastes, saved in localStorage.",
    "tags": [
      "React",
      "Vite",
      "Redux Toolkit",
      "Tailwind CSS"
    ],
    "year": "2026",
    "role": "Developer",
    "href": "/projects/pastevault",
    "githubUrl": "https://github.com/yuvanjain1206/PasteApp",
    "previewTheme": "gitsum",
    "metrics": [
      {
        "label": "Stack",
        "value": "React · Redux Toolkit"
      }
    ],
    "details": [
      "Create, view, edit, search and delete pastes.",
      "Copy and share pastes.",
      "Persistent storage using localStorage."
    ],
    "sections": [
      {
        "step": "01",
        "title": "Overview",
        "body": "Pastebin-style app to create, edit, search, copy, share and delete text pastes, saved in localStorage."
      }
    ]
  },
  {
    "id": "currency-converter",
    "slug": "currency-converter",
    "index": "03",
    "kind": "Project",
    "organization": "HTML · CSS · JavaScript",
    "title": "Currency Converter",
    "description": "Web app that converts an amount between currencies using a live exchange rate API.",
    "tags": [
      "HTML",
      "CSS",
      "JavaScript",
      "REST API"
    ],
    "year": "2026",
    "role": "Developer",
    "href": "/projects/currency-converter",
    "githubUrl": "https://github.com/yuvanjain1206/Currency-Converter",
    "previewTheme": "robotics",
    "metrics": [
      {
        "label": "Stack",
        "value": "HTML · CSS · JavaScript"
      }
    ],
    "details": [
      "Fetches rates from open.er-api.com.",
      "Currency dropdowns with country flags."
    ],
    "sections": [
      {
        "step": "01",
        "title": "Overview",
        "body": "Web app that converts an amount between currencies using a live exchange rate API."
      }
    ]
  },
  {
    "id": "ai-virtual-mouse",
    "slug": "ai-virtual-mouse",
    "index": "04",
    "kind": "Project",
    "organization": "Python · OpenCV",
    "title": "AI Virtual Mouse",
    "description": "Controls the mouse with hand gestures through a webcam.",
    "tags": [
      "Python",
      "OpenCV",
      "MediaPipe",
      "PyAutoGUI",
      "NumPy"
    ],
    "year": "2026",
    "role": "Developer",
    "href": "/projects/ai-virtual-mouse",
    "githubUrl": "https://github.com/yuvanjain1206/AI-Virtual-Mouse",
    "previewTheme": "speech",
    "metrics": [
      {
        "label": "Stack",
        "value": "Python · OpenCV"
      }
    ],
    "details": [
      "Move the cursor with the index finger.",
      "Left click, right click, scroll and screenshot gestures."
    ],
    "sections": [
      {
        "step": "01",
        "title": "Overview",
        "body": "Controls the mouse with hand gestures through a webcam."
      }
    ]
  }
] as WorkItem[],
  },

  domains: {
    eyebrow: "Domains I explore",
    heading: "Focus areas &",
    headingAccent: "engineering depth.",
    items: [
      {
        id: "ml-pipelines",
        number: "01",
        title: "Data Structures & Algorithms",
        subtitle: "200+ LeetCode problems",
        description: "Arrays, strings, recursion, binary trees and BSTs.",
        tags: ["C++", "DSA"],
        visualType: "ml",
        imageUrl: "/domains/domain-ml.webp",
        prefillMessage: "Hi Yuvan, I want to talk about Data Structures & Algorithms.",
      },
      {
        id: "world-models",
        number: "02",
        title: "Full Stack Development",
        subtitle: "Web applications",
        description: "Building across frontend and backend.",
        tags: ["Full Stack", "Git"],
        visualType: "robotics",
        imageUrl: "/domains/domain-robotics.webp",
        prefillMessage: "Hi Yuvan, I want to talk about Full Stack Development.",
      },
      {
        id: "speech-multimodal",
        number: "03",
        title: "Data with Python",
        subtitle: "Analyse and visualise",
        description: "Working with NumPy, Pandas, Matplotlib and Seaborn.",
        tags: ["Python", "Pandas"],
        visualType: "speech",
        imageUrl: "/domains/domain-speech.webp",
        prefillMessage: "Hi Yuvan, I want to talk about Data with Python.",
      },
      {
        id: "applied-genai",
        number: "04",
        title: "Generative AI",
        subtitle: "Currently learning",
        description: "LLMs, prompt engineering, embeddings, RAG and AI agents.",
        tags: ["LLMs", "RAG"],
        visualType: "genai",
        imageUrl: "/domains/domain-genai.webp",
        prefillMessage: "Hi Yuvan, I want to talk about Generative AI.",
      },
    ] satisfies DomainItem[],
  },

  skills: {
    eyebrow: "Skills & foundations",
    heading: "Core pillars,",
    headingAccent: "stack & coursework.",
    subtitle:
      "Where theory meets practice—my core concepts, tech stack, and studies.",
    pillars: [
      {
        id: "languages",
        title: "C++ & Python",
        subtitle: "Programming and OOP",
        comfort: "Core",
        comfortPct: 92,
        iconName: "code",
        image: "/pillars/python.png",
        blendMode: "transparent",
        items: ["C++", "Python", "OOP"],
        toolIds: ["python", "cpp", "c"],
      },
      {
        id: "ml-libs",
        title: "Data",
        subtitle: "Analysis and visualisation",
        comfort: "Using",
        comfortPct: 90,
        iconName: "layers",
        image: "/pillars/data.webp",
        blendMode: "fade",
        items: ["NumPy", "Pandas", "Matplotlib", "Seaborn"],
        toolIds: ["python", "numpy", "pandas", "sklearn", "matplotlib", "jupyter", "colab"],
      },
      {
        id: "ai-research",
        title: "Gen AI",
        subtitle: "LLMs, RAG and agents",
        comfort: "Learning",
        comfortPct: 85,
        iconName: "brain",
        image: "/pillars/ai.webp",
        blendMode: "fade",
        items: ["LLMs", "Prompting", "Embeddings", "RAG", "AI Agents"],
        toolIds: ["python", "sklearn", "numpy", "jupyter", "colab"],
      },
      {
        id: "deployment",
        title: "Full Stack",
        subtitle: "Web development",
        comfort: "Using",
        comfortPct: 82,
        iconName: "server",
        image: "/pillars/deployment.webp",
        blendMode: "fade",
        items: ["React", "Node.js", "Express", "MongoDB", "MySQL", "HTML/CSS/JS"],
        toolIds: ["flask", "python"],
      },
      {
        id: "tooling",
        title: "Problem Solving",
        subtitle: "DSA and tools",
        comfort: "200+ solved",
        comfortPct: 88,
        iconName: "wrench",
        image: "/pillars/dsa.png",
        blendMode: "transparent",
        items: ["DSA", "LeetCode", "Git & GitHub"],
        toolIds: ["git", "cursor"],
      },
    ] satisfies SkillPillar[],

    tools: [
      { id: "python", name: "Python", category: "Language" },
      { id: "cpp", name: "C++", category: "Language" },
      { id: "c", name: "C", category: "Language" },
      { id: "sklearn", name: "Scikit-learn", category: "ML" },
      { id: "numpy", name: "NumPy", category: "Compute" },
      { id: "pandas", name: "Pandas", category: "Data" },
      { id: "flask", name: "Flask", category: "Backend" },
      { id: "matplotlib", name: "Matplotlib", category: "Visuals" },
      { id: "jupyter", name: "Jupyter Notebook", category: "Notebooks" },
      { id: "colab", name: "Google Colab", category: "Cloud ML" },
      { id: "git", name: "Git", category: "VCS" },
      { id: "cursor", name: "Cursor", category: "IDE" },
    ] satisfies StackTool[],

    coursework: [] as CourseworkItem[],
  },

  certifications: {
    eyebrow: "Certifications",
    heading: "Credentials,",
    headingAccent: "beyond the syllabus.",
    subtitle: "Online course certificates.",
    items: [
  {
    "id": "ibm-ml",
    "title": "Machine Learning with Python",
    "issuer": "IBM · Cognitive Class",
    "category": "Machine Learning",
    "date": "Aug 2025",
    "image": "/certs/ibm-ml.png",
    "thumbImage": "/certs/ibm-ml.png"
  },
  {
    "id": "infosys-ai",
    "title": "Introduction to Artificial Intelligence",
    "issuer": "Infosys Springboard",
    "category": "AI",
    "date": "Aug 2025",
    "image": "/certs/infosys-ai.png",
    "thumbImage": "/certs/infosys-ai.png"
  }
] as CertificationItem[],
  },

  about: {
    eyebrow: "About me",
    heading: "Developer at heart,",
    headingAccent: "problem solver by habit.",
    roleLine: "B.Tech CSE · Poornima College of Engineering",
    bio: "I’m a Computer Science and Engineering student at Poornima College of Engineering, Jaipur (graduating 2028, CGPA 8.54). I have solved 200+ LeetCode problems and practise DSA consistently.",
    currentlyLearning: "Generative AI, LLMs, RAG & AI Agents",
    interests: ["Full Stack Development", "DSA", "Generative AI", "Prompt Engineering", "Embeddings"],
    educationBadge: "CSE",
    educationFooter: "Practising binary trees, BSTs, recursion, tree traversals, arrays and strings.",
    education: [{ id: "poornima", degree: "B.Tech – Computer Science and Engineering", institution: "Poornima College of Engineering · CGPA 8.54", summary: "Jaipur, Rajasthan. Graduating in 2028.", status: "Ongoing" }] satisfies EducationEntry[],
  },

  experience: {
    eyebrow: "Experience & milestones",
    heading: "The path",
    headingAccent: "so far.",
    githubUsername: profile.githubUser,
    entries: [
      // Add dates, responsibilities and achievements here
      { id: "astonous", type: "Experience", title: "Full Stack Developer Intern", organization: "Astonous", shortOrg: "Astonous", location: "Jaipur", period: "Jun – Jul 2026", dateStamp: "JUN – JUL 2026", logoType: "kvon", visualTheme: "kvon", highlights: ["Developed responsive web applications using React.js, Node.js, Express.js and MongoDB.", "Built and integrated RESTful APIs between frontend and backend.", "Implemented CRUD operations, authentication and database management with MongoDB.", "Collaborated using Git/GitHub and followed clean, reusable coding practices."] },
    ] as TimelineEntry[],
  },

  contributions: {
    eyebrow: "GitHub contributions",
    heading: "Open source &",
    headingAccent: "contributions.",
    subtitle: "Code on GitHub and problem solving on LeetCode.",
    githubUsername: profile.githubUser,
    githubUrl: profile.github,
    leetcodeUsername: profile.leetcodeUser,
    leetcodeUrl: profile.leetcode,
  },

  // Automatically hidden when empty. Add entries here to surface the Recommendations carousel.
  recommendations: [] as RecommendationItem[],

  contact: {
    eyebrow: "Contact",
    heading: "Let's build",
    headingAccent: "something real.",
    description: "Reach out about internships, opportunities or collaborations.",
    badgeText: "Open for collaborations",
    topicStarters: [
      "Job Opportunity",
      "Software Internship",
      "Interview Invitation",
      "Freelance Opportunity",
      "Project Collaboration",
      "Startup Collaboration",
      "Technical Discussion",
      "General Inquiry",
    ],
    formspreeEndpoint: process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ?? "",
    formsubmitEndpoint: `https://formsubmit.co/ajax/${profile.email}`,
    email: profile.email,
    githubUsername: profile.githubUser,
    github: profile.github,
    linkedin: profile.linkedin,
    phone: profile.phone,
  },

  footer: {
    closingLine: "Got an idea?",
    closingAccent: "Let's build it.",
    bio: `${profile.role}. ${profile.college}.`,
    onThisPage: [
      { label: "Projects", href: "/#projects" },
      { label: "Domains", href: "/#work-areas" },
      { label: "Skills", href: "/#skills" },
      { label: "About", href: "/#about" },
      { label: "Experience", href: "/#experience" },
      { label: "Contact", href: "/#contact" },
    ] satisfies NavLinkItem[],
    copyright: "© 2026 Yuvan Jain. All Rights Reserved.",
    lastUpdated: "December 2026",
    backToTopLabel: "Back to top",
  },
};
