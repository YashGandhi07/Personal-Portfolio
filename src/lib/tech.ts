export type Tech = { name: string; file: string };

const svg = (name: string, file: string): Tech => ({ name, file: `/logos/tech/${file}.svg` });

/** Mixed on purpose, so neighbours on screen come from different fields. */
export const TECH: Tech[] = [
  svg("Python", "python"), svg("Docker", "docker"), svg("React", "react"), svg("PostgreSQL", "postgresql"), svg("Swift", "swift"),
  svg("PyTorch", "pytorch"), svg("AWS", "aws"), svg("TypeScript", "typescript"), svg("Apache Cassandra", "cassandra"), svg("Git", "git"),
  svg("FastAPI", "fastapi"), svg("NumPy", "numpy"), svg("Java", "java"), svg("Next.js", "nextjs"), svg("MongoDB", "mongodb"),
  svg("Cloudflare", "cloudflare"), svg("C++", "cpp"), svg("OpenCV", "opencv"), svg("GitHub", "github"), svg("Supabase", "supabase"),
  svg("JavaScript", "javascript"), svg("NestJS", "nestjs"), svg("Linux", "linux"), svg("TensorFlow", "tensorflow"), svg("Azure", "azure"),
  svg("HTML5", "html5"), svg("Pandas", "pandas"), svg("C", "c"), svg("VS Code", "vscode"), svg("Spring Boot", "springboot"),
  svg("Vercel", "vercel"), svg("MySQL", "mysql"), { name: "SwiftUI", file: "/logos/tech/swiftui.png" }, svg("Matplotlib", "matplotlib"), svg("Node.js", "nodejs"),
  svg("CMake", "cmake"), svg("R", "r"), svg("Scikit-learn", "scikitlearn"), svg("GitHub Actions", "githubactions"), svg("CSS3", "css3"),
  svg("PostGIS", "postgis"), svg("Flask", "flask"), svg("Power BI", "powerbi"), svg("Bash", "bash"), svg("ONNX Runtime", "onnx"),
  svg("React Native", "reactnative"), svg("SQL", "sql"), svg("Django", "django"), svg("Excel", "excel"), { name: "Requests", file: "/logos/tech/requests.png" },
];

/** What was really used where: from each project's repository, the résumé and, for Embit Solutions, the previous site. */
export const WORK: Record<string, string[]> = {
  PersonalCloud: ["Python", "TypeScript", "Swift", "PostgreSQL", "SQL", "Supabase", "Azure", "Vercel", "Docker", "Bash", "GitHub Actions"],
  IntegrityCore: ["Java", "Apache Cassandra", "Python", "Docker", "Linux", "Bash", "GitHub Actions"],
  Avenure: ["Swift", "SwiftUI", "Python", "FastAPI", "PostgreSQL", "SQL", "Docker", "GitHub Actions"],
  NORTHFLINT: ["Python", "C++", "CMake", "FastAPI", "PostgreSQL", "SQL", "Next.js", "React", "TypeScript", "GitHub Actions"],
  "VJDS International": ["TypeScript", "NestJS", "Next.js", "React Native", "PostgreSQL", "PostGIS"],
  "Scarlett Nova": ["Supabase", "Cloudflare", "Python"],
  "Bizkol AI": ["TypeScript", "Docker"],
  "Embit Solutions": ["Excel"],
  "this website": ["Next.js", "React", "TypeScript", "Vercel", "GitHub Actions"],
};

export const usedIn = (name: string) => Object.keys(WORK).filter((work) => WORK[work].includes(name));

export type Line = { from: number; to: number; depth: number };

/** Joins a technology to everything it was used with, by the shortest set of lines that reaches all of them. */
export function constellation(start: number, points: { x: number; y: number }[]): Line[] {
  const names = new Set(usedIn(TECH[start].name).flatMap((work) => WORK[work]));
  const waiting = new Set(TECH.flatMap((t, i) => (i !== start && names.has(t.name) ? [i] : [])));
  const depth = new Map([[start, 0]]);
  const lines: Line[] = [];
  while (waiting.size) {
    let best = { from: start, to: -1, length: Infinity };
    for (const from of depth.keys())
      for (const to of waiting) {
        const length = Math.hypot(points[from].x - points[to].x, points[from].y - points[to].y);
        if (length < best.length) best = { from, to, length };
      }
    const d = depth.get(best.from)!;
    lines.push({ from: best.from, to: best.to, depth: d });
    depth.set(best.to, d + 1);
    waiting.delete(best.to);
  }
  return lines;
}

export type Box = { x: number; y: number; w: number; h: number };
export type Placed = { x: number; y: number; size: number };

export const FLOAT = 7;
const GAP = 6;
const MIN = 52;
const MAX = 76;

/** Repeatable random numbers, so the layout is the same on every visit. */
function random(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Scatters the logos without overlaps: each one gets its own cell, and moves freely inside it,
 * floating included. Rows are staggered and spare cells stay empty, so no grid shows.
 * Returns the height needed, which exceeds `minHeight` on narrow screens.
 */
export function scatter(count: number, width: number, minHeight: number, heading: Box): { height: number; items: Placed[] } {
  const big = width < 640 ? 60 : MAX;
  const cellW = big + GAP * 2;
  const cellH = big + (GAP + FLOAT) * 2;

  let height = minHeight;
  for (;;) {
    // The largest cells that still leave a few spare.
    for (let grow = 2.2; grow >= 1; grow -= 0.05) {
      const cols = Math.floor(width / (cellW * Math.sqrt(grow)));
      const rows = Math.floor(height / (cellH * Math.sqrt(grow)));
      if (cols < 2 || rows < 1) continue;
      const h = height / rows;
      const w = width / (cols + (cols > 6 ? 0.5 : 0));
      if (w < cellW || h < cellH) continue;
      const cells: Box[] = [];
      for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++) {
          const cell = { x: c * w + (cols > 6 && r % 2 ? w / 2 : 0), y: r * h, w, h };
          const hit = cell.x < heading.x + heading.w && cell.x + w > heading.x && cell.y < heading.y + heading.h && cell.y + h > heading.y;
          if (!hit) cells.push(cell);
        }
      if (cells.length < count) continue;

      const rand = random(7);
      const empty = new Set<number>();
      while (empty.size < cells.length - count) empty.add(Math.floor(rand() * cells.length));
      const items = cells
        .filter((_, i) => !empty.has(i))
        .map((cell, i) => {
          const size = MIN + (big - MIN) * [0, 0.67, 0.33, 1][i % 4];
          const [padX, padY] = [size / 2 + GAP, size / 2 + GAP + FLOAT];
          return { size, x: cell.x + padX + rand() * (cell.w - padX * 2), y: cell.y + padY + rand() * (cell.h - padY * 2) };
        });
      // Shuffled, so the list order does not run along the rows.
      for (let i = items.length - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        [items[i], items[j]] = [items[j], items[i]];
      }
      return { height, items };
    }
    height += 40;
  }
}
