import { CONTACT_EMAIL, education, projects, roles, skills } from "./portfolio-content";

export type Segment = { text: string; className: string };
export type SourceLine = { num: number; segments: Segment[] };

export const mint = "text-[#7fd8ae]";
export const blue = "text-[#7dc4e8]";
export const purple = "text-[#c792ea]";
export const gold = "text-[#e8c47d]";
export const ink = "text-[#f5f2ec]";
export const dim = "text-[#6b7470]";
export const muted = "text-[#a8b0ac]";

const README_LINES: SourceLine[] = [
  { num: 1, segments: [{ text: "# Yash Gandhi", className: `${ink} font-bold` }] },
  { num: 2, segments: [] },
  {
    num: 3,
    segments: [{ text: "Software Engineer · University of Guelph", className: blue }],
  },
  { num: 4, segments: [] },
  { num: 5, segments: [{ text: "## Education", className: `${ink} font-bold` }] },
  { num: 6, segments: [] },
  { num: 7, segments: [{ text: education.degree, className: `${ink} font-medium` }] },
  {
    num: 8,
    segments: [{ text: `${education.school} · ${education.expected}`, className: dim }],
  },
  { num: 9, segments: [] },
  { num: 10, segments: [{ text: "## Extracurriculars", className: `${ink} font-bold` }] },
  { num: 11, segments: [] },
  {
    num: 12,
    segments: [{ text: "Google Developer Student Club (GDSC)", className: dim }],
  },
  {
    num: 13,
    segments: [{ text: "Member", className: `${ink} font-medium` }],
  },
];

function jsonArray(key: string, items: string[], trailingComma: boolean): Segment[] {
  return [
    { text: "  ", className: ink },
    { text: `"${key}"`, className: blue },
    { text: ": [", className: ink },
    { text: items.map((item) => `"${item}"`).join(", "), className: mint },
    { text: `]${trailingComma ? "," : ""}`, className: ink },
  ];
}

const SKILLS_LINES: SourceLine[] = [
  { num: 1, segments: [{ text: "{", className: ink }] },
  { num: 2, segments: jsonArray("languages", skills.languages, true) },
  { num: 3, segments: jsonArray("frameworks", skills.frameworks, true) },
  { num: 4, segments: jsonArray("tools", skills.tools, false) },
  { num: 5, segments: [{ text: "}", className: ink }] },
];

const EXPERIENCE_LINES: SourceLine[] = [
  { num: 1, segments: [{ text: "interface Role {", className: purple }] },
  { num: 2, segments: [{ text: "  title: string;", className: muted }] },
  { num: 3, segments: [{ text: "  org: string;", className: muted }] },
  { num: 4, segments: [{ text: "  dates: string;", className: muted }] },
  { num: 5, segments: [{ text: "}", className: purple }] },
  { num: 6, segments: [] },
  {
    num: 7,
    segments: [
      { text: "const ", className: purple },
      { text: "experience", className: ink },
      { text: ": Role[] = [", className: ink },
    ],
  },
  ...roles.flatMap((role, i): SourceLine[] => {
    const base = 8 + i * 5;
    return [
      { num: base, segments: [{ text: "  {", className: ink }] },
      {
        num: base + 1,
        segments: [
          { text: "    title: ", className: ink },
          { text: `"${role.title}",`, className: mint },
        ],
      },
      {
        num: base + 2,
        segments: [
          { text: "    org: ", className: ink },
          { text: `"${role.org}",`, className: mint },
        ],
      },
      {
        num: base + 3,
        segments: [
          { text: "    dates: ", className: ink },
          { text: `"${role.dates}",`, className: mint },
        ],
      },
      { num: base + 4, segments: [{ text: "  },", className: ink }] },
    ];
  }),
  { num: 8 + roles.length * 5, segments: [{ text: "];", className: ink }] },
];

const PROJECTS_LINES: SourceLine[] = [
  { num: 1, segments: [{ text: "[", className: ink }] },
  ...projects.flatMap((project, i): SourceLine[] => {
    const base = 2 + i * 4;
    const isLast = i === projects.length - 1;
    return [
      { num: base, segments: [{ text: "  {", className: ink }] },
      {
        num: base + 1,
        segments: [
          { text: '    "name": ', className: ink },
          { text: `"${project.name}",`, className: blue },
        ],
      },
      {
        num: base + 2,
        segments: [
          { text: '    "description": ', className: ink },
          { text: `"${project.description}"`, className: mint },
        ],
      },
      {
        num: base + 3,
        segments: [{ text: isLast ? "  }" : "  },", className: ink }],
      },
    ];
  }),
  { num: 2 + projects.length * 4, segments: [{ text: "]", className: ink }] },
];

const CONTACT_LINES: SourceLine[] = [
  { num: 1, segments: [{ text: "#!/bin/bash", className: dim }] },
  { num: 2, segments: [] },
  {
    num: 3,
    segments: [
      { text: "EMAIL=", className: purple },
      { text: `"${CONTACT_EMAIL}"`, className: mint },
    ],
  },
  {
    num: 4,
    segments: [
      { text: "LINKEDIN=", className: purple },
      { text: '"linkedin.com/in/yash-gandhi"', className: mint },
    ],
  },
  {
    num: 5,
    segments: [
      { text: "GITHUB=", className: purple },
      { text: '"github.com/YashGandhi07"', className: mint },
    ],
  },
  {
    num: 6,
    segments: [
      { text: "LOCATION=", className: purple },
      { text: `"${education.location}"`, className: mint },
    ],
  },
  { num: 7, segments: [] },
  {
    num: 8,
    segments: [
      { text: "open_to_opportunities=", className: purple },
      { text: "true", className: blue },
    ],
  },
];

export type FileKey = "readme" | "skills" | "experience" | "projects" | "contact";

export function totalChars(lines: SourceLine[]): number {
  return lines.reduce(
    (sum, line) =>
      sum + line.segments.reduce((lineSum, seg) => lineSum + seg.text.length, 0),
    0
  );
}

export const EXPLORER_FILES: Record<
  FileKey,
  {
    name: string;
    route: string;
    badge: string;
    color: string;
    lang: string;
    lines: SourceLine[];
    total: number;
  }
> = {
  readme: {
    name: "README.md",
    route: "/about",
    badge: "MD",
    color: "#7dc4e8",
    lang: "Markdown",
    lines: README_LINES,
    total: totalChars(README_LINES),
  },
  skills: {
    name: "skills.json",
    route: "/skills",
    badge: "JS",
    color: "#e8c47d",
    lang: "JSON",
    lines: SKILLS_LINES,
    total: totalChars(SKILLS_LINES),
  },
  experience: {
    name: "experience.ts",
    route: "/experience",
    badge: "TS",
    color: "#c792ea",
    lang: "TypeScript",
    lines: EXPERIENCE_LINES,
    total: totalChars(EXPERIENCE_LINES),
  },
  projects: {
    name: "projects.json",
    route: "/projects",
    badge: "JS",
    color: "#e8c47d",
    lang: "JSON",
    lines: PROJECTS_LINES,
    total: totalChars(PROJECTS_LINES),
  },
  contact: {
    name: "contact.sh",
    route: "/connect",
    badge: "SH",
    color: "#7fd8ae",
    lang: "Shell Script",
    lines: CONTACT_LINES,
    total: totalChars(CONTACT_LINES),
  },
};

export const EXPLORER_ORDER: FileKey[] = [
  "readme",
  "skills",
  "experience",
  "projects",
  "contact",
];
