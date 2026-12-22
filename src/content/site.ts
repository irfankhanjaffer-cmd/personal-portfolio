export type NavItem = {
  id: string;
  label: string;
};

export type SkillCategory = {
  id: "programming" | "data" | "tools" | "strengths";
  label: string;
  shortLabel: string;
  color: string;
  summary: string;
  skills: string[];
  relatedProjects: {
    id: string;
    title: string;
  }[];
};

export type PipelineStage = {
  id: string;
  label: string;
  detail: string;
  accent: string;
};

export type Project = {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  status: "Completed" | "In progress";
  category: string;
  tagline: string;
  tools: string[];
  problem: string;
  approach: string;
  contribution: string;
  highlights: string[];
  plannedNote?: string;
  architectureStages: PipelineStage[];
  repoUrl?: string;
  screenshotPath?: string;
  screenshotAlt: string;
  accent: string;
};

export type ExperienceItem = {
  id: string;
  role: string;
  organization: string;
  type: "Entrepreneurship" | "Project-based" | "Virtual Internship";
  period: string;
  location?: string;
  url?: string;
  summary: string[];
  tags?: string[];
  accent: string;
};

export type CertificationItem = {
  id: string;
  title: string;
  issuer: string;
  date: string;
  badge?: string;
  imagePath?: string;
  verifyUrl?: string;
  description: string;
  accent: string;
};

export const SITE_CONFIG = {
  name: "Irfan Khan J",
  monogram: "IK",
  roleTitle: "AI/ML & Data Science · Python · SQL · Power BI",
  heroLine: "Turning raw data into insight and intelligent applications.",
  location: "Chennai, India",
  graduationYear: "2027",
  cgpa: "8.28 / 10",
  degree: "B.Tech, Artificial Intelligence & Data Science",
  college: "Aalim Muhammed Salegh College of Engineering, Chennai",
  email: "irfankhanjaffer@gmail.com",
  // Phone number intentionally omitted from public site and public resume.
  links: {
    github: "https://github.com/irfankhanjaffer-cmd",
    linkedin: "https://www.linkedin.com/in/irfan-khan-2b620a2b2/",
    vmakitec: "https://www.vmakitec.tech/",
    ecommerceRepo:
      "https://github.com/irfankhanjaffer-cmd/E-Commerce-Pipeline-Python-SQL-PowerBI",
  },
  // Drop your redacted public resume PDF at public/resume.pdf.
  // Until then, /resume provides a clean, print-ready public version (no phone number).
  resumePageUrl: "/resume",
  portraitPath: "/images/portrait.jpg",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://irfankhan.vercel.app",
};

export const NAV_ITEMS: NavItem[] = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export const ABOUT_CONTENT = {
  eyebrow: "01 / About",
  heading: "Finding clear signal inside messy, real-world data.",
  paragraphs: [
    "I'm Irfan Khan J, a final-year B.Tech Artificial Intelligence & Data Science student graduating in 2027 with a CGPA of 8.28 / 10 at Aalim Muhammed Salegh College of Engineering, Chennai.",
    "My work spans the analytics pipeline from raw data cleaning and feature engineering in Python to structured storage in PostgreSQL and interactive decision dashboards in Power BI. I also co-founded Vmakitec Services and Tech Solutions, turning practical requirements into software and AI-powered solutions.",
    "I am currently seeking AI/ML and Data Science internships where I can contribute clean engineering, analytical rigor, and curiosity from day one.",
  ],
  education: [
    {
      degree: "B.Tech, Artificial Intelligence & Data Science",
      institution: "Aalim Muhammed Salegh College of Engineering, Chennai",
      period: "2023 – 2027",
      detail: "CGPA: 8.28 / 10",
    },
    {
      degree: "12th (HSC) & 10th (SSLC)",
      institution: "Sri Sushwani Matha Jain Vidyalaya Senior Secondary School",
      period: "2023 · 2021",
      detail: "Higher & Secondary Education",
    },
  ],
  languages: [
    { name: "Tamil", level: "Advanced" },
    { name: "Hindi", level: "Upper Intermediate" },
    { name: "English", level: "Intermediate" },
  ],
};

// Strictly from the Technical Skills section of the resume. No percentage bars.
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    label: "Programming & Databases",
    shortLabel: "Prog & DB",
    color: "#FF5C39",
    summary:
      "Core languages and relational storage used to write transformation pipelines and query transactional datasets.",
    skills: ["Python", "SQL", "PostgreSQL"],
    relatedProjects: [
      {
        id: "ecommerce-pipeline",
        title: "E-Commerce Data Pipeline & Analytics Dashboard",
      },
    ],
  },
  {
    id: "data",
    label: "Data & Analysis",
    shortLabel: "Data & EDA",
    color: "#6EE7F9",
    summary:
      "End-to-end exploratory workflows that turn unrefined records into clean features, trends, and testable signals.",
    skills: [
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Data Cleaning",
      "Feature Engineering",
      "Exploratory Data Analysis",
    ],
    relatedProjects: [
      {
        id: "ecommerce-pipeline",
        title: "E-Commerce Data Pipeline & Analytics Dashboard",
      },
      {
        id: "mindtwin",
        title: "MindTwin: AI Mental Health Monitoring Platform",
      },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    shortLabel: "Tools",
    color: "#7C5CFF",
    summary:
      "Reporting and version-control tooling for reproducible analysis and stakeholder-ready dashboards.",
    skills: ["Power BI", "GitHub"],
    relatedProjects: [
      {
        id: "ecommerce-pipeline",
        title: "E-Commerce Data Pipeline & Analytics Dashboard",
      },
    ],
  },
  {
    id: "strengths",
    label: "Strengths",
    shortLabel: "Strengths",
    color: "#F4F1EA",
    summary:
      "How I approach open-ended problems: question the data, isolate what matters, and frame clear decisions.",
    skills: [
      "Analytical Thinking",
      "Insight Generation",
      "Data-Driven Decision Making",
    ],
    relatedProjects: [
      {
        id: "ecommerce-pipeline",
        title: "E-Commerce Data Pipeline & Analytics Dashboard",
      },
      {
        id: "mindtwin",
        title: "MindTwin: AI Mental Health Monitoring Platform",
      },
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "ecommerce-pipeline",
    index: "01",
    title: "E-Commerce Data Pipeline & Analytics Dashboard",
    shortTitle: "E-Commerce Pipeline",
    status: "Completed",
    category: "Data Engineering · Analytics",
    tagline:
      "End-to-end workflow extracting, cleaning, and transforming e-commerce sales data into PostgreSQL and interactive Power BI dashboards.",
    tools: ["Python", "Pandas", "NumPy", "PostgreSQL", "SQL", "Power BI"],
    problem:
      "Raw transactional e-commerce sales records are fragmented and inconsistent, making it difficult for stakeholders to track KPIs, customer behavior, and demand trends reliably.",
    approach:
      "Built a structured pipeline in Python (Pandas, NumPy) to extract, clean, and engineer features from sales data, loaded the refined tables into PostgreSQL with optimised SQL queries, and connected interactive Power BI dashboards for reporting.",
    contribution:
      "Designed and implemented the Python cleaning and feature engineering stages, authored the PostgreSQL schema and optimised analytical SQL queries, and built the Power BI KPI dashboards.",
    highlights: [
      "End-to-end extraction, cleaning, and transformation of e-commerce sales data.",
      "Exploratory data analysis and feature engineering uncovering sales, customer, and demand trends.",
      "Optimised SQL queries to structure, store, and retrieve large transactional datasets.",
      "Interactive Power BI dashboards presenting KPIs, sales performance, and customer insights.",
    ],
    architectureStages: [
      {
        id: "raw",
        label: "Raw Data",
        detail: "Unrefined e-commerce transactional sales datasets",
        accent: "#A3A1AD",
      },
      {
        id: "cleaning",
        label: "Cleaning & EDA",
        detail: "Python (Pandas, NumPy) transformation & feature engineering",
        accent: "#FF5C39",
      },
      {
        id: "postgres",
        label: "PostgreSQL",
        detail: "Structured storage & optimised SQL retrieval queries",
        accent: "#7C5CFF",
      },
      {
        id: "powerbi",
        label: "Power BI",
        detail: "Interactive KPIs, sales performance & customer dashboards",
        accent: "#6EE7F9",
      },
    ],
    repoUrl:
      "https://github.com/irfankhanjaffer-cmd/E-Commerce-Pipeline-Python-SQL-PowerBI",
    screenshotPath: "/images/projects/ecommerce-dashboard.png",
    screenshotAlt:
      "E-Commerce Data Pipeline & Analytics Dashboard preview showing raw data to Power BI flow",
    accent: "#6EE7F9",
  },
  {
    id: "mindtwin",
    index: "02",
    title: "MindTwin: AI Mental Health Monitoring Platform",
    shortTitle: "MindTwin",
    status: "In progress",
    category: "Final-Year Project · Cross-Platform AI",
    tagline:
      "Cross-platform mental health monitoring application with a planned Digital Twin engine for mood, sleep, voice tone, and crisis-risk alerts.",
    tools: ["Flutter", "SQLite", "Firebase FCM", "Machine Learning", "Provider"],
    problem:
      "Patients and therapists often lack continuous, structured visibility between sessions into shifts in mood, sleep, and emotional signals.",
    approach:
      "Building a cross-platform application (Android, iOS, Web) with role-based access for patients and therapists, pairing local storage (SQLite) and Firebase FCM notifications with a planned Digital Twin ML service.",
    contribution:
      "Designing the cross-platform architecture, role-based access flow, and planned Digital Twin data pipeline as part of my final-year B.Tech project.",
    plannedNote:
      "This project is actively in progress. The Digital Twin ML crisis-risk prediction service, therapist alerts, scheduling, session notes, treatment tracking, and encrypted messaging represent the planned system scope.",
    highlights: [
      "Role-based access design for patients and therapists across Android, iOS, and Web.",
      "Planned Digital Twin engine tracking mood, sleep, and voice tone signals.",
      "Planned ML service for crisis-risk prediction paired with Firebase FCM therapist alerts.",
      "Planned scope includes scheduling, session notes, treatment tracking, and encrypted messaging.",
    ],
    architectureStages: [
      {
        id: "signals",
        label: "Signals (Planned)",
        detail: "Mood, sleep & voice tone inputs from patients",
        accent: "#A3A1AD",
      },
      {
        id: "app",
        label: "Flutter + SQLite",
        detail: "Cross-platform role-based patient & therapist client",
        accent: "#6EE7F9",
      },
      {
        id: "twin",
        label: "Digital Twin ML",
        detail: "Planned crisis-risk prediction model & analysis",
        accent: "#7C5CFF",
      },
      {
        id: "alerts",
        label: "Therapist Alerts",
        detail: "Planned Firebase FCM notifications & care tracking",
        accent: "#FF5C39",
      },
    ],
    screenshotPath: "/images/projects/mindtwin-preview.png",
    screenshotAlt:
      "MindTwin AI Mental Health Monitoring Platform architecture preview",
    accent: "#7C5CFF",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "vmakitec",
    role: "Co-Founder & Technology Developer",
    organization: "Vmakitec Services and Tech Solutions (MSME Registered)",
    type: "Entrepreneurship",
    period: "Active Venture",
    location: "Chennai",
    url: "https://www.vmakitec.tech/",
    summary: [
      "Co-founded an MSME-registered startup delivering custom software, AI-powered solutions, and digital services for businesses and individuals.",
      "Turn client requirements into practical web, mobile, and AI/ML solutions, from planning and technical architecture to deployment.",
      "Identify real-world problems and business opportunities, shaping them into technology products.",
    ],
    tags: ["Python", "Machine Learning", "AI", "Data Science", "Web Development"],
    accent: "#FF5C39",
  },
  {
    id: "data-analyst",
    role: "Data Analyst (Project-Based / Fresher)",
    organization: "Independent & Collaborative Analytics Projects",
    type: "Project-based",
    period: "Mar 2026 – Present",
    summary: [
      "Analyzed data trends using Python and SQL to support business decision-making.",
      "Created reports and dashboards in Power BI for stakeholder presentations.",
      "Collaborated with team members to gather, clean, and organize data for analytics projects.",
    ],
    tags: ["Python", "SQL", "Power BI"],
    accent: "#6EE7F9",
  },
  {
    id: "adroit",
    role: "Virtual Intern",
    organization: "AdroIT Technologies Innovative Solutions Pvt. Ltd.",
    type: "Virtual Internship",
    period: "Dec 2025 – Feb 2026",
    location: "Chennai",
    summary: [
      "Built a Project Management Tool covering planning through delivery.",
      "Applied software development practices to design and implement core project-tracking features.",
    ],
    tags: ["Software Development", "Project Tracking"],
    accent: "#7C5CFF",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "oracle-agentic-ai",
    title: "Oracle Certified Agentic AI Foundations Associate",
    issuer: "Oracle University",
    date: "Jul 2026",
    description:
      "Foundations of agentic AI concepts, workflows, and applied intelligent systems.",
    imagePath: "/images/certificates/oracle-agentic-ai.png",
    accent: "#FF5C39",
  },
  {
    id: "nptel-bi-analytics",
    title: "Business Intelligence & Analytics",
    issuer: "NPTEL · IIT Madras",
    date: "Jan – Apr 2026",
    badge: "Elite",
    description:
      "Rigorous coursework covering business intelligence, analytical modeling, and data-driven reporting.",
    imagePath: "/images/certificates/nptel-bi-analytics.png",
    accent: "#6EE7F9",
  },
];

export const VMAKITEC_CONTENT = {
  eyebrow: "06 / Venture",
  title: "Vmakitec Services & Tech Solutions",
  badge: "MSME Registered",
  summary:
    "Co-founded to bridge practical business problems with clean engineering — delivering custom software, AI-powered solutions, and digital services for businesses and individuals.",
  services: [
    "Custom Web & Mobile Software",
    "AI / ML & Data Science Solutions",
    "Technical Architecture & Deployment",
    "Digital Services for Businesses",
  ],
  url: "https://www.vmakitec.tech/",
};
