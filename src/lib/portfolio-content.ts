import { CONTACT_EMAIL, RESUME_PATH, LINKEDIN_URL, GITHUB_URL } from "./contact";

export const bio =
  "CS + AI @ Guelph.\nEngineering intelligent systems, scalable software, and the technology that connects them.";

export const education = {
  degree: "Honours Bachelor of Computing, AI Specialization (Co-op)",
  school: "University of Guelph, School of Computer Science",
  location: "Toronto, Ontario, Canada",
  expected: "Expected April 2030",
};

export const skills = {
  languages: ["Python", "Java", "C", "HTML", "CSS", "SQL", "R", "TypeScript"],
  frameworks: [
    "React",
    "NumPy",
    "Pandas",
    "Matplotlib",
    "requests",
    "TensorFlow",
    "Scikit-Learn",
    "Next.js",
    "FastAPI",
    "ONNX Runtime",
    "OpenCV",
    "Django",
    "Flask",
  ],
  tools: ["Linux", "Git", "GitHub", "VS Code", "Excel", "Docker", "Vercel", "PostgreSQL"],
};

export const roles = [
  {
    title: "Software Engineer",
    org: "Independent work",
    dates: "2024 — Present",
    detail:
      "Building tools and interfaces people can trust.",
  },
];

export type ExperienceEntry = {
  company: string;
  title: string;
  org?: string;
  category: string;
  location: string;
  dates: string;
  current?: boolean;
  bullets: string[];
};

export const experience: ExperienceEntry[] = [
  {
    company: "Embit Solutions",
    title: "IT & Data Operations Co-op Student",
    category: "Software",
    location: "Brampton, Ontario, Canada",
    dates: "Jan — Aug 2024",
    bullets: [
      "Supported internal software reporting systems by analyzing operational and financial data to identify reporting errors, data inconsistencies, and process gaps, improving the accuracy and reliability of system outputs used by multiple stakeholders.",
      "Built and maintained structured Excel-based reporting tools and technical documentation to track key metrics, monitor trends, and troubleshoot recurring data issues, reducing manual effort and improving system efficiency.",
      "Collaborated with departmental stakeholders to validate data inputs and identify dataset inconsistencies, reducing reporting turnaround time by 20% and improving the reliability of system outputs.",
    ],
  },
  {
    company: "BizKol AI",
    title: "Front End Developer Intern",
    category: "Engineering",
    location: "Toronto, Ontario, Canada",
    dates: "May — Aug 2025",
    bullets: [
      'Resolved issues across the platform\'s AI agent system by diagnosing broken market-data retrieval, fixing form submission errors in the "add agent" flow, and restoring reliable agent functionality.',
      "Built a search feature and in-app help tool using TypeScript, and used Docker to containerize and streamline deployment, improving usability and performance across the platform.",
    ],
  },
  {
    company: "ScarlettNova",
    title: "Software Systems Analyst Intern",
    category: "Software",
    location: "Ottawa, Ontario, Canada",
    dates: "May — Aug 2026",
    bullets: [
      "Handled issues across internal software systems by breaking down user-reported bugs, troubleshooting system behavior, and documenting findings to support reliable and timely resolutions.",
      "Assisted with system setup and configuration, troubleshot workflow issues, and documented processes to help keep internal systems consistent, maintainable, and easy to support.",
      "Worked closely with cross-functional team members to track, prioritize, and resolve technical issues, clearly communicate progress, and support process improvements, contributing to a 24% reduction in turnaround time.",
    ],
  },
  {
    company: "University of Guelph",
    title: "Technical Career Coach",
    org: "Experiential Learning Hub",
    category: "Academia",
    location: "Guelph, Ontario, Canada",
    dates: "Sep 2026 — Present",
    current: true,
    bullets: [
      "Coach CS and AI students one-on-one on resumes, cover letters, and interview technique, tailoring guidance to each student's target role and helping them present coursework and projects with the depth and precision employers expect.",
      "Lead mock technical and behavioral interviews, drawing on a software engineering background to help students articulate technical tradeoffs, debugging processes, and system design decisions with clarity and confidence.",
    ],
  },
];

export const projects = [
  {
    name: "Face Access Control",
    description:
      "Live face recognition access control (detect → liveness → align → embed → match) with RetinaFace, ArcFace, and MiniFASNet, served via FastAPI.",
    tags: ["RetinaFace", "ArcFace", "MiniFASNet", "FastAPI"],
  },
  {
    name: "Stock-Direction Predictor",
    description:
      "A leakage-safe ML pipeline (21 ticker×horizon models, walk-forward CV) benchmarked against a naive baseline. Full-stack app on Next.js, PostgreSQL, and Vercel with a key-gated API.",
    tags: ["Next.js", "PostgreSQL", "Vercel", "Walk-forward CV"],
  },
];

export { CONTACT_EMAIL, RESUME_PATH, LINKEDIN_URL, GITHUB_URL };
