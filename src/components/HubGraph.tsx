import Link from "next/link";
import type { CSSProperties } from "react";
import { RESUME_PATH } from "@/lib/portfolio-content";

const mono =
  "var(--font-jetbrains-mono), ui-monospace, 'Courier New', monospace";

type Node = {
  eyebrow: string;
  label: string;
  href: string;
  top: number;
  left: number;
  download?: boolean;
};

const NODES: Node[] = [
  { eyebrow: "PROFILE", label: "About", href: "/about", top: 2, left: 50 },
  { eyebrow: "SIGNAL", label: "Contact", href: "/connect", top: 26, left: 6 },
  { eyebrow: "TIMELINE", label: "Experience", href: "/experience", top: 26, left: 94 },
  { eyebrow: "STACK", label: "Skills", href: "/skills", top: 74, left: 6 },
  { eyebrow: "BUILDS", label: "Projects", href: "/projects", top: 74, left: 94 },
  { eyebrow: "SOURCE", label: "Resume", href: RESUME_PATH, top: 98, left: 50, download: true },
];

const MERIDIANS = [100, 85, 62, 34, 10];
const LATITUDES = [
  { offset: -68, scale: 0.74 },
  { offset: -38, scale: 0.93 },
  { offset: 0, scale: 1 },
  { offset: 38, scale: 0.93 },
  { offset: 68, scale: 0.74 },
];

const SPARKLES = [
  [150, 62], [210, 90], [96, 108], [150, 150], [204, 172],
  [104, 190], [150, 238], [176, 118], [126, 132], [230, 150],
  [70, 150], [166, 200], [134, 100], [190, 210],
];

function WireframeSphere() {
  return (
    <div className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[46%] -translate-x-1/2 -translate-y-1/2">
      <div
        className="absolute inset-[-60%] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(125,196,232,0.30) 0%, rgba(127,216,174,0.14) 35%, transparent 70%)",
        }}
      />
      <div
        className="absolute inset-[10%] rounded-full blur-2xl"
        style={{ background: "radial-gradient(circle, rgba(255,255,255,0.9) 0%, rgba(125,196,232,0.35) 40%, transparent 75%)" }}
      />
      <svg
        viewBox="0 0 300 300"
        className="relative h-full w-full"
        style={{ animation: "spin-slow 40s linear infinite" }}
      >
        <g fill="none" stroke="#7dc4e8" strokeOpacity="0.55" strokeWidth="0.6">
          {MERIDIANS.map((rx, i) => (
            <ellipse key={`m-${i}`} cx="150" cy="150" rx={rx} ry="100" />
          ))}
          {LATITUDES.map((lat, i) => (
            <ellipse
              key={`l-${i}`}
              cx="150"
              cy={150 + lat.offset}
              rx={100 * lat.scale}
              ry={100 * lat.scale * 0.26}
            />
          ))}
        </g>
        <circle cx="150" cy="150" r="100" fill="none" stroke="#7fd8ae" strokeOpacity="0.5" strokeWidth="0.8" />
        {SPARKLES.map(([cx, cy], i) => (
          <circle
            key={`s-${i}`}
            cx={cx}
            cy={cy}
            r="1.6"
            fill="#bfe8ff"
            style={{
              animation: `twinkle 3.4s ease-in-out ${(i % 6) * 0.5}s infinite`,
            }}
          />
        ))}
      </svg>
    </div>
  );
}

function NodeLines() {
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      {NODES.map((node, i) => (
        <line
          key={i}
          x1={50}
          y1={50}
          x2={node.left}
          y2={node.top}
          stroke="rgba(125,196,232,0.35)"
          strokeWidth={0.15}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}

function NodeCard({ node }: { node: Node }) {
  const content = (
    <div
      className="group/card w-[10.5rem] rounded-lg px-4 py-3 transition-all duration-300 hover:-translate-y-0.5"
      style={{
        background: "rgba(8,10,12,0.85)",
        border: "1px solid rgba(255,255,255,0.09)",
        backdropFilter: "blur(6px)",
      }}
    >
      <p
        className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-[#7dc4e8]"
        style={{ fontFamily: mono }}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#7dc4e8]" />
        {node.eyebrow}
      </p>
      <p className="mt-1.5 text-[15px] text-[#a8b0ac] transition-colors duration-300 group-hover/card:text-white">
        {node.label}
      </p>
    </div>
  );

  const style: CSSProperties = {
    top: `${node.top}%`,
    left: `${node.left}%`,
    transform: "translate(-50%, -50%)",
  };

  if (node.download) {
    return (
      <a href={node.href} download className="absolute z-10" style={style}>
        {content}
      </a>
    );
  }

  return (
    <Link href={node.href} className="absolute z-10" style={style}>
      {content}
    </Link>
  );
}

export default function HubGraph() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[38rem]">
      <style>{`
        @keyframes spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes twinkle { 0%, 100% { opacity: 0.15; } 50% { opacity: 1; } }
      `}</style>
      <NodeLines />
      <WireframeSphere />
      {NODES.map((node) => (
        <NodeCard key={node.label} node={node} />
      ))}
    </div>
  );
}
