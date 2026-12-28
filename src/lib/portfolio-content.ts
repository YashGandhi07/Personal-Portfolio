import { CONTACT_EMAIL, RESUME_PATH, LINKEDIN_URL, GITHUB_URL } from "./contact";

export const bio =
  "CS + AI @ Guelph.\nEngineering intelligent systems, scalable software, and the technology that connects them.";

export const education = {
  degree: "Honours Bachelor of Computing, AI Specialization (Co-op)",
  school: "University of Guelph, School of Computer Science",
  location: "Toronto, Ontario, Canada",
  expected: "Expected April 2030",
  minor: "Minor in Accounting",
  gpa: "Major GPA 3.70 / 4.0",
};

export const leadership = [
  {
    org: "University of Guelph Robotics Team",
    title: "Software Team Lead",
    dates: "2026 — Present",
    detail: "Obstacle detection for a student-built rover, tested across 4 sub-teams.",
  },
  {
    org: "Google Developer Student Club (GDSC)",
    title: "Developer Lead",
    dates: "2025 — Present",
  },
];

export const certifications = [
  "Anthropic AI Fluency (2026)",
  "Google Data Analytics (2025)",
  "Meta Front-End Development (2025)",
];

export const skills = {
  languages: [
    "Python",
    "Java",
    "C",
    "C++",
    "TypeScript",
    "JavaScript",
    "Swift",
    "SQL",
    "Bash",
    "R",
    "HTML",
    "CSS",
  ],
  frameworks: [
    "React",
    "React Native",
    "NestJS",
    "Spring Boot",
    "PyTorch",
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
  tools: [
    "Linux",
    "Git",
    "GitHub",
    "GitHub Actions",
    "VS Code",
    "Docker",
    "AWS",
    "Vercel",
    "PostgreSQL",
    "MySQL",
    "MongoDB",
    "CMake",
    "Excel",
  ],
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
    company: "VJDS International",
    title: "Software Developer",
    category: "Software",
    location: "Edmonton, Alberta, Canada (Remote)",
    dates: "Oct — Dec 2026",
    bullets: [
      "Engineered the Reverse Buying and Collective Buying modules end-to-end for a commerce platform, letting buyers request bids from suppliers and pool orders into group purchases, built in TypeScript (NestJS, Next.js, React Native) on a 9-person team.",
      "Designed 23 REST APIs and 8 PostgreSQL tables, using row-level locking so an offer can never be accepted twice, PostGIS to find suppliers within a set radius, and an automated job that closes group buys and awards the top-voted supplier.",
      "Shipped 11 web pages and 13 mobile screens from design docs and Figma prototypes, backed by 15 integration and 50+ unit tests in Vitest asserting correct behaviour under simultaneous requests.",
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

export type Project = {
  name: string;
  description: string;
  tags: string[];
  repo?: string;
  demo?: { label: string; href: string };
};

export const projects: Project[] = [
  {
    name: "NORTHFLINT",
    description:
      "Hardware intelligence platform streaming live CPU, memory, and NVIDIA GPU usage from paired macOS and Windows devices to a Next.js dashboard, with a multithreaded C++20 benchmarking engine and statistical testing to separate real performance changes from noise.",
    tags: ["C++20", "FastAPI", "PostgreSQL", "Next.js"],
    repo: "https://github.com/YashGandhi07/Hardware-Intelligence-Platform",
    demo: { label: "Explore a CPU and GPU in 3D", href: "/hardware.html" },
  },
  {
    name: "LYRA",
    description:
      "Autonomous on-device AI assistant for iPhone and Mac that handles voice commands, automates daily tasks, and delivers personalized briefings, with a 340 ms median request-processing time and no external AI services.",
    tags: ["Swift", "SwiftUI", "Foundation Models", "App Intents"],
    repo: "https://github.com/YashGandhi07/LYRA",
  },
  {
    name: "Face Access Control",
    description:
      "Live face recognition access control (detect → liveness → align → embed → match) with RetinaFace, ArcFace, and MiniFASNet, served via FastAPI.",
    tags: ["RetinaFace", "ArcFace", "MiniFASNet", "FastAPI"],
    repo: "https://github.com/YashGandhi07/face-access-control",
  },
  {
    name: "Stock-Direction Predictor",
    description:
      "A leakage-safe ML pipeline (21 ticker×horizon models, walk-forward CV) benchmarked against a naive baseline. Full-stack app on Next.js, PostgreSQL, and Vercel with a key-gated API.",
    tags: ["Next.js", "PostgreSQL", "Vercel", "Walk-forward CV"],
  },
];

export { CONTACT_EMAIL, RESUME_PATH, LINKEDIN_URL, GITHUB_URL };
