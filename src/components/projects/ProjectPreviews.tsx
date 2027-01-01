"use client";

import { useEffect, useState } from "react";
import type { ReactElement } from "react";
import Image from "next/image";
import { mono } from "@/components/ide/shared";

export const BLUE = "#7dc4e8";
export const MINT = "#7fd8ae";
export const PURPLE = "#c792ea";

export const ACCENTS = [BLUE, PURPLE];

export function FaceAccessPreview() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setPhase((p) => (p + 1) % 2), 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative h-44 overflow-hidden rounded-lg bg-black">
      <Image
        src="/face-scan.jpg"
        alt="Face recognition mesh scan"
        fill
        sizes="(max-width: 640px) 100vw, 50vw"
        className="object-contain opacity-90"
      />

      <span
        className="scan-line absolute"
        style={{
          background: `linear-gradient(90deg, transparent, ${BLUE}, transparent)`,
          boxShadow: `0 0 14px 2px ${BLUE}`,
        }}
      />

      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 to-transparent px-3 py-2">
        <p
          key={phase}
          className="reveal text-[11px]"
          style={{
            fontFamily: mono,
            color: phase === 0 ? "#a8b0ac" : MINT,
            animationDuration: "0.4s",
          }}
        >
          {phase === 0 ? "scanning face mesh…" : "✓ verified — confidence 0.97"}
        </p>
        <span
          className="h-1.5 w-1.5 rounded-full"
          style={{ background: phase === 0 ? BLUE : MINT }}
        />
      </div>
    </div>
  );
}

export function StockPredictorPreview() {
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setDrawn(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div className="relative h-44 overflow-hidden rounded-lg bg-black/50">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(199,146,234,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(199,146,234,0.5) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      <div
        className="absolute right-4 top-4 text-sm font-semibold"
        style={{ fontFamily: mono, color: PURPLE }}
      >
        14 / 21 beat baseline
      </div>

      <svg
        viewBox="0 0 300 100"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-8 h-24 w-full"
      >
        <defs>
          <linearGradient id="stockFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={PURPLE} stopOpacity="0.35" />
            <stop offset="100%" stopColor={PURPLE} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0,70 L20,58 L40,64 L60,38 L80,50 L100,22 L120,40 L140,60 L160,68 L180,52 L200,60 L220,36 L240,50 L260,30 L280,20 L300,26 V100 H0 Z"
          fill="url(#stockFill)"
          opacity={drawn ? 1 : 0}
          style={{ transition: "opacity 0.6s ease 0.9s" }}
        />
        <path
          d="M0,70 L20,58 L40,64 L60,38 L80,50 L100,22 L120,40 L140,60 L160,68 L180,52 L200,60 L220,36 L240,50 L260,30 L280,20 L300,26"
          fill="none"
          stroke={PURPLE}
          strokeWidth="2"
          pathLength={1}
          style={{
            strokeDasharray: 1,
            strokeDashoffset: drawn ? 0 : 1,
            transition: "stroke-dashoffset 1.1s cubic-bezier(0.16,1,0.3,1)",
          }}
        />
      </svg>

      <div
        className="absolute inset-x-4 bottom-4 flex justify-between text-[10px] uppercase tracking-[0.15em] text-[#6b7470]"
        style={{ fontFamily: mono }}
      >
        <span>Tickers</span>
        <span>Horizon</span>
        <span>Walk-forward CV</span>
      </div>
    </div>
  );
}

function PipelinePreview({ stages, accent }: { stages: string[]; accent: string }) {
  return (
    <div
      className="flex h-32 items-center justify-center gap-1 overflow-hidden rounded-lg px-1"
      style={{
        background: `radial-gradient(ellipse at 50% 0%, ${accent}1f, transparent 70%), #080a09`,
        fontFamily: "var(--font-jetbrains-mono), ui-monospace, monospace",
      }}
    >
      {stages.map((stage, i) => (
        <span key={stage} className="flex items-center gap-1">
          {i > 0 ? (
            <span aria-hidden="true" style={{ color: accent }}>
              →
            </span>
          ) : null}
          <span
            className="whitespace-nowrap rounded border px-1.5 py-1 text-[10px] text-[#f5f2ec]"
            style={{ borderColor: `${accent}40`, background: `${accent}12` }}
          >
            {stage}
          </span>
        </span>
      ))}
    </div>
  );
}

export function NorthflintPreview() {
  return <PipelinePreview accent={BLUE} stages={["C++20", "FastAPI", "Postgres", "Next.js"]} />;
}

export function LyraPreview() {
  return <PipelinePreview accent={PURPLE} stages={["Voice", "On-device model", "Checked plan"]} />;
}

export const PREVIEWS: Record<string, () => ReactElement> = {
  NORTHFLINT: NorthflintPreview,
  LYRA: LyraPreview,
  "Face Access Control": FaceAccessPreview,
  "Stock-Direction Predictor": StockPredictorPreview,
};

export const STATUS: Record<string, string> = {
  NORTHFLINT: "macOS · Linux",
  LYRA: "On-device · iOS",
  "Face Access Control": "Real-time · camera",
  "Stock-Direction Predictor": "Deployed",
};
