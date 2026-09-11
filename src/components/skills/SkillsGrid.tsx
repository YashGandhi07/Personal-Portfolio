"use client";

import { useState } from "react";
import { Braces, Layers, Wrench } from "lucide-react";
import { mono } from "@/components/ide/shared";
import { skills } from "@/lib/portfolio-content";
import { SKILL_ICONS, SKILL_BRAND_COLORS } from "@/lib/skill-icons";

const BLUE = "#7dc4e8";
const MINT = "#7fd8ae";
const PURPLE = "#c792ea";

const ICONS = SKILL_ICONS;
const BRAND_COLORS = SKILL_BRAND_COLORS;

const CATEGORIES = [
  { key: "languages", label: "Languages", accent: BLUE, headerIcon: Braces, items: skills.languages },
  { key: "frameworks", label: "Frameworks", accent: MINT, headerIcon: Layers, items: skills.frameworks },
  { key: "tools", label: "Tools", accent: PURPLE, headerIcon: Wrench, items: skills.tools },
];

const TOTAL = CATEGORIES.reduce((sum, c) => sum + c.items.length, 0);

function SkillChip({
  item,
  accent,
  delay,
}: {
  item: string;
  accent: string;
  delay: number;
}) {
  const [hovered, setHovered] = useState(false);
  const Icon = ICONS[item];
  const brandColor = BRAND_COLORS[item] ?? accent;

  return (
    <div
      className="reveal flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 transition-all duration-200"
      style={{
        animationDelay: `${delay}ms`,
        borderColor: hovered ? `${brandColor}55` : "rgba(245,242,236,0.08)",
        background: hovered ? `${brandColor}12` : "rgba(245,242,236,0.02)",
        boxShadow: hovered ? `0 10px 24px -14px ${brandColor}90` : "none",
        transform: hovered ? "translateY(-2px)" : "none",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <span
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md transition-transform duration-200"
        style={{
          background: `${brandColor}22`,
          color: brandColor,
          transform: hovered ? "scale(1.08)" : "none",
        }}
      >
        {Icon ? (
          <Icon size={14} />
        ) : (
          <span className="text-[10px] font-bold">{item[0]}</span>
        )}
      </span>
      <span className="text-sm text-[#f5f2ec]">{item}</span>
    </div>
  );
}

export default function SkillsGrid() {
  return (
    <div className="mt-16 pb-24">
      <p
        className="reveal text-xs uppercase tracking-[0.35em] text-[#7dc4e8]"
        style={{ fontFamily: mono, animationDelay: "0ms" }}
      >
        Profile <span className="text-[#6b7470]">/ Skills</span>
      </p>

      <h1
        className="reveal mt-3 text-4xl font-bold tracking-tight text-[#f5f2ec] sm:text-5xl"
        style={{ animationDelay: "60ms" }}
      >
        SKILLS
        <span className="cursor-blink ml-1 text-[#7dc4e8]">_</span>
      </h1>
      <div
        className="reveal mt-4 flex items-baseline gap-1.5"
        style={{ animationDelay: "100ms" }}
      >
        <span className="text-lg font-bold tabular-nums" style={{ color: MINT }}>
          {TOTAL}
        </span>
        <span
          className="text-[11px] uppercase tracking-[0.15em] text-[#6b7470]"
          style={{ fontFamily: mono }}
        >
          technologies across {CATEGORIES.length} categories
        </span>
      </div>
      <p className="reveal mt-3 max-w-lg text-sm text-[#a8b0ac]" style={{ animationDelay: "140ms" }}>
        Languages, frameworks, and tools used to build things that work.
      </p>

      <div
        className="reveal relative mt-10 overflow-hidden rounded-2xl border"
        style={{
          animationDelay: "200ms",
          borderColor: "rgba(245,242,236,0.1)",
          background:
            "linear-gradient(165deg, rgba(245,242,236,0.04), rgba(245,242,236,0.015) 60%)",
        }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px"
          style={{ background: `linear-gradient(90deg, transparent, ${BLUE}, transparent)` }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full blur-3xl"
          style={{ background: `${BLUE}14` }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-12 -left-10 h-48 w-48 rounded-full blur-3xl"
          style={{ background: `${PURPLE}10` }}
        />

        <div className="relative">
          {CATEGORIES.map((category, ci) => {
            const HeaderIcon = category.headerIcon;
            return (
              <div
                key={category.key}
                className={ci > 0 ? "border-t px-6 py-7 sm:px-8" : "px-6 py-7 sm:px-8"}
                style={{ borderColor: "rgba(245,242,236,0.07)" }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                      style={{ background: `${category.accent}1a`, color: category.accent }}
                    >
                      <HeaderIcon size={16} />
                    </span>
                    <p
                      className="text-[11px] uppercase tracking-[0.25em] text-[#a8b0ac]"
                      style={{ fontFamily: mono }}
                    >
                      {category.label}
                    </p>
                  </div>
                  <span
                    className="text-[10px] tabular-nums text-[#575d5b]"
                    style={{ fontFamily: mono }}
                  >
                    {String(ci + 1).padStart(2, "0")} / {String(CATEGORIES.length).padStart(2, "0")}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-2.5">
                  {category.items.map((item, ii) => (
                    <SkillChip
                      key={item}
                      item={item}
                      accent={category.accent}
                      delay={260 + ci * 80 + ii * 40}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
