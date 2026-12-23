import {
  CONTACT_EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  RESUME_PATH,
  bio,
  certifications,
  education,
  experience,
  leadership,
  projects,
  skills,
} from "./portfolio-content";

export type Segment = { text: string; className: string; href?: string };
export type SourceLine = { num: number; segments: Segment[] };

export const mint = "text-[#7fd8ae]";
export const blue = "text-[#7dc4e8]";
export const purple = "text-[#c792ea]";
export const gold = "text-[#e8c47d]";
export const coral = "text-[#f0917f]";
export const ink = "text-[#f5f2ec]";
export const dim = "text-[#7d8783]";
export const muted = "text-[#a8b0ac]";

export function seg(text: string, className: string = ink, href?: string): Segment {
  return href ? { text, className, href } : { text, className };
}

/** Numbers a file's lines so content edits never need manual renumbering. */
function toLines(rows: Segment[][]): SourceLine[] {
  return rows.map((segments, i) => ({ num: i + 1, segments }));
}

const h1 = (text: string) => [seg("# ", dim), seg(text, `${ink} font-bold`)];
const h2 = (text: string) => [seg("## ", dim), seg(text, `${blue} font-bold`)];
const blank: Segment[] = [];

const displayUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

const README_LINES = toLines([
  h1("Yash Gandhi"),
  ...bio.split("\n").map((line) => [seg("> ", mint), seg(line, muted)]),
  blank,
  h2("Education"),
  [seg(education.school, ink)],
  [seg(education.degree, muted)],
  [seg(`${education.minor} · ${education.gpa} · ${education.expected}`, dim)],
  blank,
  h2("Leadership"),
  ...leadership.map((l) => [
    seg("- ", mint),
    seg(l.title, ink),
    seg(`, ${l.org} `, muted),
    seg(`(${l.dates})`, dim),
  ]),
  blank,
  h2("Certifications"),
  ...certifications.map((c) => [seg("- ", mint), seg(c, muted)]),
]);

const PROJECTS_LINES = toLines([
  h1("Projects"),
  ...projects.flatMap((p) => [
    blank,
    h2(p.name),
    [seg(p.description, muted)],
    p.tags.flatMap((tag, i) => [
      ...(i > 0 ? [seg(" ", dim)] : []),
      seg(`\`${tag}\``, gold),
    ]),
    ...(p.repo
      ? [[seg("[source](", dim), seg(displayUrl(p.repo), `${mint} underline`, p.repo), seg(")", dim)]]
      : []),
  ]),
]);

const EXPERIENCE_LINES = toLines([
  [seg("import type ", purple), seg("{ Role } "), seg("from ", purple), seg('"./types"', mint), seg(";")],
  blank,
  [seg("export const ", purple), seg("experience", blue), seg(": Role[] = [")],
  ...[...experience].reverse().flatMap((e) => [
    [seg("  {")],
    [seg("    company: ", muted), seg(`"${e.company}"`, mint), seg(",")],
    [seg("    title: ", muted), seg(`"${e.title}"`, mint), seg(",")],
    [seg("    dates: ", muted), seg(`"${e.dates}"`, gold), seg(",")],
    [seg("    location: ", muted), seg(`"${e.location}"`, mint), seg(",")],
    [seg("    highlights: [", muted)],
    ...e.bullets.map((b) => [seg(`      "${b}"`, dim), seg(",")]),
    [seg("    ],", muted)],
    [seg("  },")],
  ]),
  [seg("];")],
]);

function jsonArray(key: string, items: string[], last: boolean): Segment[] {
  return [
    seg(`  "${key}"`, blue),
    seg(": ["),
    ...items.flatMap((item, i) => [
      ...(i > 0 ? [seg(", ", dim)] : []),
      seg(`"${item}"`, mint),
    ]),
    seg(last ? "]" : "],"),
  ];
}

const SKILLS_LINES = toLines([
  [seg("{")],
  jsonArray("languages", skills.languages, false),
  jsonArray("frameworks", skills.frameworks, false),
  jsonArray("tools", skills.tools, true),
  [seg("}")],
]);

const shellVar = (name: string, value: string, href?: string): Segment[] => [
  seg(`${name}=`, purple),
  seg('"', mint),
  seg(value, href ? `${mint} underline` : mint, href),
  seg('"', mint),
];

const CONTACT_LINES = toLines([
  [seg("#!/usr/bin/env bash", dim)],
  [seg("# press Run, or type ./contact.sh in the terminal", dim)],
  blank,
  shellVar("EMAIL", CONTACT_EMAIL, `mailto:${CONTACT_EMAIL}`),
  shellVar("LINKEDIN", displayUrl(LINKEDIN_URL), LINKEDIN_URL),
  shellVar("GITHUB", displayUrl(GITHUB_URL), GITHUB_URL),
  shellVar("LOCATION", education.location),
  blank,
  [seg("OPEN_TO_OPPORTUNITIES=", purple), seg("true", blue)],
  blank,
  [seg("echo ", blue), seg('"Say hi: $EMAIL"', mint)],
]);

/** What `./contact.sh` prints when it runs. */
export const CONTACT_OUTPUT: Segment[][] = [
  [seg("email     ", dim), seg(CONTACT_EMAIL, `${mint} underline`, `mailto:${CONTACT_EMAIL}`)],
  [seg("linkedin  ", dim), seg(displayUrl(LINKEDIN_URL), `${mint} underline`, LINKEDIN_URL)],
  [seg("github    ", dim), seg(displayUrl(GITHUB_URL), `${mint} underline`, GITHUB_URL)],
  [seg("location  ", dim), seg(education.location, muted)],
  [seg(`Say hi: ${CONTACT_EMAIL}`, ink)],
];

export type FileKey =
  | "readme"
  | "projects"
  | "experience"
  | "skills"
  | "contact"
  | "resume";

export function totalChars(lines: SourceLine[]): number {
  return lines.reduce(
    (sum, line) =>
      sum + line.segments.reduce((lineSum, s) => lineSum + s.text.length, 0),
    0
  );
}

export type WorkspaceFile = {
  name: string;
  route: string;
  badge: string;
  color: string;
  lang: string;
  lines: SourceLine[];
  total: number;
};

function file(
  name: string,
  route: string,
  badge: string,
  color: string,
  lang: string,
  lines: SourceLine[]
): WorkspaceFile {
  return { name, route, badge, color, lang, lines, total: totalChars(lines) };
}

export const EXPLORER_FILES: Record<FileKey, WorkspaceFile> = {
  readme: file("README.md", "/about", "MD", "#7fd8ae", "Markdown", README_LINES),
  projects: file("projects.md", "/projects", "MD", "#7dc4e8", "Markdown", PROJECTS_LINES),
  experience: file("experience.ts", "/experience", "TS", "#c792ea", "TypeScript", EXPERIENCE_LINES),
  skills: file("skills.json", "/skills", "JS", "#e8c47d", "JSON", SKILLS_LINES),
  contact: file("contact.sh", "/connect", "SH", "#7fd8ae", "Shell Script", CONTACT_LINES),
  resume: file("resume.pdf", RESUME_PATH, "PDF", "#f0917f", "PDF", []),
};

export const EXPLORER_GROUPS: { label: string; files: FileKey[] }[] = [
  { label: "portfolio", files: ["readme", "projects", "experience"] },
  { label: "profile", files: ["skills", "contact", "resume"] },
];

export const EXPLORER_ORDER: FileKey[] = EXPLORER_GROUPS.flatMap((g) => g.files);

export function findFile(name: string): FileKey | undefined {
  const wanted = name.trim().replace(/^\.\//, "").toLowerCase();
  return EXPLORER_ORDER.find((key) => EXPLORER_FILES[key].name.toLowerCase() === wanted);
}
