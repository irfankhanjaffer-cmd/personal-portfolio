export type NavItem = {
  id: string;
  label: string;
};

export type SkillItem = {
  name: string;
  projects: string[]; // project IDs this skill relates to
};

export type SkillCategory = {
  id: "programming" | "data" | "tools" | "strengths";
  label: string;
  skills: SkillItem[];
};

export type ArchitectureStage = {
  id: string;
  label: string;
  detail: string;
};

export type Project = {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  status: "Completed" | "In progress";
  category: string;
  year: string;
  summary: string;
  problem: string;
  approach: string;
  role: string;
  tools: string[];
  highlights: string[];
  plannedNote?: string;
  architectureStages: ArchitectureStage[];
  repoUrl?: string;
  /** Optional real screenshot path. Leave empty to display the labeled SVG illustration. */
  image?: string;
  imageAlt: string;
};

export type ExperienceItem = {
  id: string;
  role: string;
  organization: string;
  type: "Co-founder" | "Project-based" | "Virtual internship";
  period: string;
  location?: string;
  url?: string;
  summary: string[];
  tags?: string[];
};

export type CertificationItem = {
  id: string;
  title: string;
  issuer: string;
  date: string;
  distinction?: string;
};

export const SITE_CONFIG = {
  name: "Irfan Khan J",
  monogram: "IK",
  roleTitle: "AI/ML & Data Science · Python · SQL · Power BI",
  heroLine: "Turning raw data into insight and intelligent applications.",
  location: "Chennai, India",
  graduationYear: 2027,
  cgpa: 8.28,
  cgpaScale: "10",
  degree: "B.Tech, Artificial Intelligence & Data Science",
  college: "Aalim Muhammed Salegh College of Engineering, Chennai",
  email: "irfankhanjaffer@gmail.com",
  // Phone number intentionally omitted from public site and public resume.
  // Optional portrait path: leave empty to show the live dot-field canvas.
  portrait: "",
  links: {
    github: "https://github.com/irfankhanjaffer-cmd",
    linkedin: "https://www.linkedin.com/in/irfan-khan-2b620a2b2/",
    vmakitec: "https://www.vmakitec.tech/",
    ecommerceRepo:
      "https://github.com/irfankhanjaffer-cmd/E-Commerce-Pipeline-Python-SQL-PowerBI",
  },
  resumePageUrl: "/resume",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://irfankhan.vercel.app",
};

export const NAV_ITEMS: NavItem[] = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export const PROJECTS: Project[] = [
  {
    id: "ecommerce-pipeline",
    index: "01",
    title: "E-Commerce Data Pipeline & Analytics Dashboard",
    shortTitle: "E-Commerce Pipeline",
    status: "Completed",
    category: "Data Engineering · Analytics",
    year: "2026",
    summary:
      "End-to-end pipeline extracting, cleaning, and transforming e-commerce sales data into PostgreSQL and interactive Power BI dashboards.",
    problem:
      "Raw transactional e-commerce sales records are fragmented and inconsistent, making reliable tracking of KPIs, customer trends, and demand difficult.",
    approach:
      "Built a structured workflow in Python (Pandas, NumPy) to extract, clean, and engineer features, loaded the structured datasets into PostgreSQL with optimised SQL queries, and connected interactive Power BI dashboards.",
    role: "Sole builder — Python cleaning & feature engineering, PostgreSQL schema and SQL queries, and Power BI dashboard design.",
    tools: ["Python", "Pandas", "NumPy", "PostgreSQL", "SQL", "Power BI"],
    highlights: [
      "End-to-end pipeline to extract, clean, and transform e-commerce sales data.",
      "Exploratory data analysis and feature engineering uncovering sales, customer, and demand trends.",
      "Optimised SQL queries to structure, store, and retrieve large transactional datasets.",
      "Interactive Power BI dashboards showing KPIs, sales performance, and customer insights.",
    ],
    architectureStages: [
      { id: "raw", label: "Raw Data", detail: "Transactional sales CSVs" },
      { id: "clean", label: "Cleaning & EDA", detail: "Python · Pandas · NumPy" },
      { id: "db", label: "PostgreSQL", detail: "Structured tables & SQL" },
      { id: "bi", label: "Power BI", detail: "Interactive KPI dashboards" },
    ],
    repoUrl:
      "https://github.com/irfankhanjaffer-cmd/E-Commerce-Pipeline-Python-SQL-PowerBI",
    image: "",
    imageAlt:
      "Illustration of the E-Commerce data pipeline flowing from raw data through Python cleaning and PostgreSQL into Power BI dashboards",
  },
  {
    id: "mindtwin",
    index: "02",
    title: "MindTwin: AI Mental Health Monitoring Platform",
    shortTitle: "MindTwin",
    status: "In progress",
    category: "Final-Year Project · Cross-Platform AI",
    year: "2026 – 2027",
    summary:
      "Cross-platform mental health monitoring application with role-based access and a planned Digital Twin engine for crisis-risk prediction and therapist alerts.",
    problem:
      "Patients and therapists often lack continuous, structured visibility into changes in mood, sleep, and emotional signals between sessions.",
    approach:
      "Building a cross-platform app (Android, iOS, Web) using Flutter, SQLite, Provider, and Firebase FCM, paired with a planned Digital Twin ML service for mood, sleep, and voice-tone monitoring.",
    role: "Final-year project developer — designing the cross-platform app architecture, role-based access flow, and planned Digital Twin pipeline.",
    tools: ["Flutter", "SQLite", "Firebase FCM", "Machine Learning", "Provider"],
    plannedNote:
      "MindTwin is currently in progress. The Digital Twin engine, ML crisis-risk prediction service, therapist alerts, scheduling, session notes, treatment tracking, and encrypted messaging are planned features.",
    highlights: [
      "Role-based access for patients and therapists across Android, iOS, and Web.",
      "Planned Digital Twin engine tracking mood, sleep, and voice tone.",
      "Planned ML service for crisis-risk prediction and therapist alerts via Firebase FCM.",
      "Planned scope includes scheduling, session notes, treatment tracking, and encrypted messaging.",
    ],
    architectureStages: [
      { id: "signals", label: "Inputs (Planned)", detail: "Mood, sleep & voice tone" },
      { id: "client", label: "Flutter + SQLite", detail: "Role-based mobile & web app" },
      { id: "ml", label: "Digital Twin ML", detail: "Planned risk prediction" },
      { id: "alerts", label: "Therapist Alerts", detail: "Planned Firebase FCM flow" },
    ],
    image: "",
    imageAlt:
      "Illustration of the MindTwin planned architecture showing mood, sleep, and voice signals flowing into a Digital Twin ML service and therapist alerts",
  },
];

export const ABOUT_CONTENT = {
  heading: "Calm, rigorous engineering from raw data to clear decisions.",
  paragraphs: [
    "I'm Irfan Khan J, a final-year B.Tech Artificial Intelligence & Data Science student (graduating 2027, CGPA 8.28 / 10) at Aalim Muhammed Salegh College of Engineering, Chennai.",
    "I work across the analytics lifecycle — cleaning and transforming datasets in Python, structuring queries in PostgreSQL, and turning findings into interactive Power BI dashboards. Alongside my degree, I co-founded Vmakitec Services and Tech Solutions (MSME Registered), building custom software and AI-powered solutions.",
    "My goal is an AI/ML or Data Science internship where I can contribute clean code, analytical curiosity, and disciplined execution.",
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
      detail: "Senior Secondary & Secondary",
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
    skills: [
      { name: "Python", projects: ["ecommerce-pipeline", "mindtwin"] },
      { name: "SQL", projects: ["ecommerce-pipeline"] },
      { name: "PostgreSQL", projects: ["ecommerce-pipeline"] },
    ],
  },
  {
    id: "data",
    label: "Data & Analysis",
    skills: [
      { name: "Pandas", projects: ["ecommerce-pipeline"] },
      { name: "NumPy", projects: ["ecommerce-pipeline"] },
      { name: "Matplotlib", projects: ["ecommerce-pipeline"] },
      { name: "Data Cleaning", projects: ["ecommerce-pipeline"] },
      { name: "Feature Engineering", projects: ["ecommerce-pipeline", "mindtwin"] },
      { name: "Exploratory Data Analysis", projects: ["ecommerce-pipeline"] },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    skills: [
      { name: "Power BI", projects: ["ecommerce-pipeline"] },
      { name: "GitHub", projects: ["ecommerce-pipeline", "mindtwin"] },
    ],
  },
  {
    id: "strengths",
    label: "Strengths",
    skills: [
      { name: "Analytical Thinking", projects: ["ecommerce-pipeline", "mindtwin"] },
      { name: "Insight Generation", projects: ["ecommerce-pipeline"] },
      {
        name: "Data-Driven Decision Making",
        projects: ["ecommerce-pipeline", "mindtwin"],
      },
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "vmakitec",
    role: "Co-Founder & Technology Developer",
    organization: "Vmakitec Services and Tech Solutions (MSME Registered)",
    type: "Co-founder",
    period: "Active venture",
    location: "Chennai",
    url: "https://www.vmakitec.tech/",
    summary: [
      "Co-founded an MSME-registered startup delivering custom software, AI-powered solutions, and digital services for businesses and individuals.",
      "Turn client requirements into practical web, mobile, and AI/ML solutions, from planning and technical architecture to deployment.",
      "Identify real-world problems and business opportunities, and shape them into technology products.",
    ],
    tags: ["Python", "Machine Learning", "AI", "Data Science", "Web Development"],
  },
  {
    id: "data-analyst",
    role: "Data Analyst (Project-Based / Fresher)",
    organization: "Independent & Collaborative Projects",
    type: "Project-based",
    period: "Mar 2026 – Present",
    summary: [
      "Analyzed data trends using Python and SQL to support business decision-making.",
      "Created reports and dashboards in Power BI for stakeholder presentations.",
      "Collaborated with team members to gather, clean, and organize data for analytics projects.",
    ],
    tags: ["Python", "SQL", "Power BI"],
  },
  {
    id: "adroit",
    role: "Virtual Intern",
    organization: "AdroIT Technologies Innovative Solutions Pvt. Ltd.",
    type: "Virtual internship",
    period: "Dec 2025 – Feb 2026",
    location: "Chennai",
    summary: [
      "Built a Project Management Tool, covering planning through delivery.",
      "Applied software development practices to design and implement core project-tracking features.",
    ],
    tags: ["Software Development", "Project Tracking"],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "oracle-agentic-ai",
    title: "Oracle Certified Agentic AI Foundations Associate",
    issuer: "Oracle University",
    date: "Jul 2026",
  },
  {
    id: "nptel-bi-analytics",
    title: "Business Intelligence & Analytics",
    issuer: "NPTEL · IIT Madras",
    date: "Jan – Apr 2026",
    distinction: "Elite",
  },
];
