export type ProjectId = "personalcloud" | "integritycore" | "avenure" | "northflint";

export type Project = {
  id: ProjectId;
  name: string;
  tagline: string;
  /** What the picture shows. */
  image: string;
  /** A photo without a moving version. */
  still?: boolean;
  description: string;
  /** Shown on the card. */
  highlight: { value: string; text: string };
  badges: string[];
  /** Colour of the badges. */
  accent: string;
  /** Stages a request passes through, in order. */
  architecture: { name: string; text: string }[];
  decisions: { title: string; text: string }[];
  /** Measured, each from the project's own repository. */
  metrics: { value: string; text: string }[];
  note: string;
  repo: string;
};

export const projects: Project[] = [
  {
    id: "personalcloud",
    name: "PersonalCloud",
    tagline: "Secure Cloud Synchronization Platform",
    image: "A silver MacBook and an iPhone showing the same list of files, with a cloud above them",
    description: "Synchronizes files across devices, resolves conflicting changes and restores previous versions.",
    highlight: { value: "107,432 requests", text: "from 100 simulated devices in a 45-minute local test. All succeeded, and no confirmed change was lost." },
    badges: ["Python", "Supabase", "Distributed Systems"],
    accent: "#93c5fd",
    architecture: [
      { name: "Device", text: "Saves every change locally first, so it works offline." },
      { name: "Client library", text: "Python, TypeScript and Swift, all passing the same tests." },
      { name: "PostgreSQL functions", text: "Hold the sync rules, behind row-level security." },
      { name: "Live updates", text: "Tell the other devices that something changed." },
    ],
    decisions: [
      { title: "Rules in the database", text: "Everything that reaches the data passes through it, so no client can skip a check." },
      { title: "A change names its base version", text: "If that version is no longer current, the server writes nothing and returns its copy. Nobody's edit is silently lost." },
      { title: "Merge field by field", text: "Two devices can change different fields of one item and keep both edits." },
      { title: "From Azure to Supabase", text: "It first ran on Azure. I moved it to a free plan in December 2026 and compared every row." },
    ],
    metrics: [
      { value: "107,432", text: "requests from 100 simulated devices in 45 minutes, all answered (local stack)" },
      { value: "0", text: "confirmed changes lost in that run" },
      { value: "0.52 s", text: "median time from one device to another over the internet" },
      { value: "10,000", text: "random histories with crashes and lost requests; none lost a change" },
    ],
    note: "Live as a private project. Registration is closed.",
    repo: "https://github.com/YashGandhi07/Secure-Cloud-Synchronization-Platform",
  },
  {
    id: "integritycore",
    name: "IntegrityCore",
    tagline: "Distributed Database Integrity Engine",
    image: "Equipment cabinets with orange and blue cables and red status lights",
    still: true,
    description: "Detects silent data corruption in Apache Cassandra through checksum verification.",
    highlight: { value: "0 incorrect or missing", text: "results across 400 fault-injection tests." },
    badges: ["Java", "Apache Cassandra", "Data Integrity"],
    accent: "#fbbf24",
    architecture: [
      { name: "Read request", text: "Arrives at Cassandra for an uncompressed table." },
      { name: "Checksum reader", text: "The patch loads the stored checksums and reads whole chunks." },
      { name: "Verification", text: "Compares each chunk before any byte is used." },
      { name: "Answer or error", text: "Healthy data is returned. Damaged data fails loudly." },
    ],
    decisions: [
      { title: "Fail the read", text: "An error can be repaired. A wrong answer that looks right gets copied to healthy replicas." },
      { title: "Keep the file format", text: "Existing tables are protected without a schema change or a rewrite." },
      { title: "Damage real clusters", text: "A Python toolkit starts Cassandra, damages its files on purpose and checks every answer with its own parser." },
    ],
    metrics: [
      { value: "0 of 400", text: "random faults gave wrong or missing data with the patch; 159 of 320 did without it" },
      { value: "1, not 3", text: "replicas hold the damage after a corrupted read" },
      { value: "40 of 40", text: "cycles of damage and recovery brought all data back" },
      { value: "~8%", text: "more CPU for a small read, the cost of checking" },
    ],
    note: "Research project for two known Cassandra issues reported by others. The patch has not been submitted to Apache.",
    repo: "https://github.com/YashGandhi07/Distributed-Database-Integrity-Engine",
  },
  {
    id: "avenure",
    name: "Avenure",
    tagline: "AI-Driven Personal Management Platform",
    image: "Two iPhones showing the Today and Health screens of Avenure",
    description: "A private personal management platform for iPhone and Mac that brings together scheduling, focus, health and spending with on-device AI.",
    highlight: { value: "AI on your device", text: "Requests are understood on the iPhone or Mac, and saved data is encrypted there." },
    badges: ["Swift", "SwiftUI", "On-Device AI"],
    accent: "#bef264",
    architecture: [
      { name: "Your words", text: "Typed or spoken. Fixed rules read them first." },
      { name: "On-device model", text: "Apple's model helps only when the rules don't understand." },
      { name: "Your confirmation", text: "Every change is shown first, and can be undone." },
      { name: "Encrypted storage", text: "Data is encrypted and stored locally, with optional synchronization through a self-hosted server." },
    ],
    decisions: [
      { title: "The model cannot act", text: "It may say what kind of request it is. Dates, times and amounts always come from your own words." },
      { title: "The device comes first", text: "The app works without an account and without a connection." },
      { title: "Merge field by field", text: "If two devices change the same field, the newer edit wins and the other is kept." },
    ],
    metrics: [
      { value: "86.6%", text: "of 209 requests written by others understood correctly, up from 66.5% with rules alone" },
      { value: "0 of 4,704", text: "sync requests failed in a load test on one computer" },
      { value: "18.5 ms", text: "99th percentile for sending a change, in the same test" },
      { value: "1,200", text: "randomized workflows completed after fixes; 47.5% passed on the first run" },
    ],
    note: "In development, not in the App Store. The screens are the real app with sample entries; its photos are credited in the repository.",
    repo: "https://github.com/YashGandhi07/AI-Driven-Personal-Management-Platform",
  },
  {
    id: "northflint",
    name: "NORTHFLINT",
    tagline: "Hardware Intelligence Platform",
    image: "Close-up of a processor installed on a black motherboard",
    description: "A cross-platform system for CPU benchmarking, hardware monitoring and performance analysis.",
    highlight: { value: "Cross-platform", text: "C++ CPU benchmarks and live hardware monitoring, tested on macOS and Linux." },
    badges: ["Python", "Hardware Monitoring", "Performance Engineering"],
    accent: "#c4b5fd",
    architecture: [
      { name: "Benchmark engine", text: "C++20. Checks every output and keeps every sample." },
      { name: "API", text: "FastAPI runs the engine and rejects malformed reports." },
      { name: "PostgreSQL", text: "Stores each experiment with its hardware and build details." },
      { name: "Dashboard", text: "Next.js, with live readings and run comparisons." },
    ],
    decisions: [
      { title: "Keep every sample", text: "A single best time hides noise, so each run stores all its measurements." },
      { title: "Test the difference", text: "Two runs are compared with a Mann-Whitney U test, which says whether a gap is likely noise." },
      { title: "Closed by default", text: "Everything listens on the local machine only. Network access is prepared but not enabled." },
    ],
    metrics: [
      { value: "5.6×", text: "faster to read a matrix in memory order: 7.44 ms against 41.54 ms" },
      { value: "30", text: "measured runs per result, after warm-up, on an Apple M5" },
      { value: "No gain", text: "from more threads on vector add at this size, reported as measured" },
    ],
    note: "Runs locally on macOS. The Windows agent has only run on GitHub's test machines, and GPU optimization is planned, not built.",
    repo: "https://github.com/YashGandhi07/Hardware-Intelligence-Platform",
  },
];

export type Job = {
  company: string;
  role: string;
  focus: string;
  industry: string;
  dates: string;
  current?: boolean;
};

/** Oldest first. From the résumé of December 2026. */
export const jobs: Job[] = [
  { company: "Bizkol AI", role: "GTM Engineer", focus: "AI Outreach Workflows", industry: "Influencer Marketing", dates: "May \u2013 Aug 2025" },
  { company: "Scarlett Nova", role: "AI Engineer", focus: "AI Readiness Assessment", industry: "Artificial Intelligence", dates: "May \u2013 Aug 2026" },
  { company: "VJDS International", role: "Software Engineer", focus: "Bidding & Group Purchasing", industry: "B2B Commerce", dates: "Sept \u2013 Dec 2026" },
  { company: "University of Guelph", role: "Technical Career Coach", focus: "Résumé & Interview Coaching", industry: "Academia", dates: "Sept 2026 \u2013 Present", current: true },
  { company: "UofG Robotics Team", role: "Software Team Lead", focus: "Rover Obstacle Detection", industry: "Robotics", dates: "Oct 2026 \u2013 Present", current: true },
];
