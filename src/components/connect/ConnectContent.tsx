"use client";

import { useRef, useState } from "react";
import { Mail, MapPin, Copy, Check, ArrowUpRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import type { IconType } from "react-icons";
import { mono } from "@/components/ide/shared";
import {
  CONTACT_EMAIL,
  LINKEDIN_URL,
  GITHUB_URL,
  education,
} from "@/lib/portfolio-content";

const BLUE = "#7dc4e8";
const MINT = "#7fd8ae";
const PURPLE = "#c792ea";

type Row = {
  label: string;
  value: string;
  href?: string;
  icon: LucideIcon | IconType;
  accent: string;
  copyable?: boolean;
};

const ROWS: Row[] = [
  {
    label: "Email",
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
    icon: Mail,
    accent: BLUE,
    copyable: true,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/yash-gandhi",
    href: LINKEDIN_URL,
    icon: FaLinkedin,
    accent: MINT,
  },
  {
    label: "GitHub",
    value: "github.com/YashGandhi07",
    href: GITHUB_URL,
    icon: FaGithub,
    accent: PURPLE,
  },
  {
    label: "Location",
    value: education.location,
    icon: MapPin,
    accent: BLUE,
  },
];

function ContactRow({ row, index }: { row: Row; index: number }) {
  const ref = useRef<HTMLAnchorElement & HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const [hovered, setHovered] = useState(false);
  const Icon = row.icon;
  const isExternal = row.href?.startsWith("http");

  function handleMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }

  async function handleCopy(e: React.MouseEvent) {
    e.preventDefault();
    await navigator.clipboard.writeText(row.value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  const content = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), ${row.accent}14, transparent 70%)`,
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-[3px] transition-opacity duration-300"
        style={{
          background: `linear-gradient(180deg, transparent, ${row.accent}, transparent)`,
          opacity: hovered ? 1 : 0,
        }}
      />
      <span className="relative flex items-center gap-4 sm:gap-5">
        <span
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-all duration-300"
          style={{
            background: hovered
              ? `linear-gradient(155deg, ${row.accent}33, ${row.accent}0d)`
              : `${row.accent}12`,
            borderColor: hovered ? `${row.accent}55` : "rgba(245,242,236,0.08)",
            color: row.accent,
            boxShadow: hovered ? `0 0 22px -6px ${row.accent}80` : "none",
            transform: hovered ? "translateY(-1px)" : "none",
          }}
        >
          <Icon size={17} />
        </span>
        <span>
          <span
            className="block text-[10px] uppercase tracking-[0.28em] text-[#6b7470]"
            style={{ fontFamily: mono }}
          >
            {row.label}
          </span>
          <span
            className="mt-1 block text-base font-medium transition-colors duration-200 sm:text-lg"
            style={{ color: hovered && row.href ? row.accent : "#f5f2ec" }}
          >
            {row.value}
          </span>
        </span>
      </span>

      <span className="relative flex items-center gap-4">
        <span
          className="hidden text-[10px] tabular-nums text-[#575d5b] sm:inline"
          style={{ fontFamily: mono }}
        >
          {String(index + 1).padStart(2, "0")} / {String(ROWS.length).padStart(2, "0")}
        </span>
        {row.copyable ? (
          <button
            type="button"
            onClick={handleCopy}
            aria-label={`Copy ${row.label.toLowerCase()}`}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#6b7470] transition-colors duration-150 hover:bg-white/5 hover:text-[#f5f2ec]"
          >
            {copied ? <Check size={14} style={{ color: MINT }} /> : <Copy size={14} />}
          </button>
        ) : isExternal ? (
          <ArrowUpRight
            size={16}
            className="shrink-0 transition-all duration-300"
            style={{
              color: row.accent,
              opacity: hovered ? 1 : 0,
              transform: hovered ? "translate(0, 0)" : "translate(-4px, 4px)",
            }}
          />
        ) : null}
      </span>
    </>
  );

  const sharedClassName =
    "group relative flex items-center justify-between gap-4 overflow-hidden px-5 py-5 outline-none transition-colors duration-300 focus-visible:bg-white/[0.03] sm:px-7";
  const sharedStyle = {
    background: hovered ? `${row.accent}0a` : "transparent",
  };
  const handlers = {
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
    onMouseMove: handleMove,
  };

  if (row.href) {
    return (
      <a
        ref={ref}
        href={row.href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noreferrer" : undefined}
        className={sharedClassName}
        style={sharedStyle}
        {...handlers}
      >
        {content}
      </a>
    );
  }

  return (
    <div ref={ref} className={sharedClassName} style={sharedStyle} {...handlers}>
      {content}
    </div>
  );
}

export default function ConnectContent() {
  return (
    <div className="mt-16 pb-24">
      <div className="reveal flex items-center gap-3" style={{ animationDelay: "0ms" }}>
        <p
          className="text-xs uppercase tracking-[0.35em] text-[#7dc4e8]"
          style={{ fontFamily: mono }}
        >
          Profile <span className="text-[#6b7470]">/ Connect</span>
        </p>
      </div>

      <h1
        className="reveal mt-3 text-4xl font-bold tracking-tight text-[#f5f2ec] sm:text-5xl"
        style={{ animationDelay: "60ms" }}
      >
        CONNECT
        <span className="cursor-blink ml-1 text-[#7dc4e8]">_</span>
      </h1>
      <p
        className="reveal mt-4 max-w-lg text-sm leading-relaxed text-[#a8b0ac]"
        style={{ animationDelay: "110ms" }}
      >
        Always happy to talk shop, opportunities, or a good problem worth
        solving.
      </p>

      <div
        className="reveal relative mt-10 overflow-hidden rounded-2xl border"
        style={{
          animationDelay: "180ms",
          borderColor: "rgba(245,242,236,0.1)",
          background:
            "linear-gradient(165deg, rgba(245,242,236,0.04), rgba(245,242,236,0.015) 60%)",
        }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px"
          style={{
            background: `linear-gradient(90deg, transparent, ${BLUE}, transparent)`,
          }}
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
          {ROWS.map((row, i) => (
            <div
              key={row.label}
              className={`reveal-x ${i > 0 ? "border-t" : ""}`}
              style={{
                borderColor: "rgba(245,242,236,0.07)",
                animationDelay: `${260 + i * 90}ms`,
              }}
            >
              <ContactRow row={row} index={i} />
            </div>
          ))}
        </div>
      </div>

      <div className="reveal mt-5 flex items-center gap-2 px-1" style={{ animationDelay: "660ms" }}>
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#7fd8ae]" />
        <span className="text-xs text-[#a8b0ac]" style={{ fontFamily: mono }}>
          open_to_opportunities = true
        </span>
      </div>
    </div>
  );
}
