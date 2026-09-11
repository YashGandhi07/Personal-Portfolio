"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, animate, useMotionValue, useTransform } from "framer-motion";
import {
  MapPin,
  ArrowUpRight,
  Mail,
  GraduationCap,
  Building2,
  Briefcase,
  Layers,
  Braces,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { mono } from "@/components/ide/shared";
import { ACCENTS, PREVIEWS, STATUS } from "@/components/projects/ProjectPreviews";
import { SKILL_ICONS, SKILL_BRAND_COLORS } from "@/lib/skill-icons";
import {
  education,
  skills,
  roles,
  experience,
  projects,
  CONTACT_EMAIL,
  LINKEDIN_URL,
  GITHUB_URL,
} from "@/lib/portfolio-content";

const BLUE = "#7dc4e8";
const MINT = "#7fd8ae";
const PURPLE = "#c792ea";

const TECH_COUNT =
  skills.languages.length + skills.frameworks.length + skills.tools.length;

const STACK_GROUPS: { label: string; accent: string; icon: LucideIcon; items: string[] }[] = [
  { label: "Languages", accent: BLUE, icon: Braces, items: skills.languages },
  { label: "Frameworks", accent: MINT, icon: Layers, items: skills.frameworks },
  { label: "Tools", accent: PURPLE, icon: Wrench, items: skills.tools },
];

function StackChip({ item, accent }: { item: string; accent: string }) {
  const [hovered, setHovered] = useState(false);
  const Icon = SKILL_ICONS[item];
  const brandColor = SKILL_BRAND_COLORS[item] ?? accent;

  return (
    <span
      className="item-lift inline-flex cursor-default items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs text-[#f5f2ec] transition-all duration-150"
      style={{
        borderColor: hovered ? `${brandColor}55` : `${accent}26`,
        background: hovered ? `${brandColor}14` : `${accent}0a`,
        boxShadow: hovered ? `0 6px 16px -10px ${brandColor}90` : "none",
        transform: hovered ? "translateY(-1px)" : "none",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {Icon ? (
        <Icon size={12} style={{ color: brandColor }} />
      ) : (
        <span
          className="flex h-3 w-3 items-center justify-center text-[8px] font-bold"
          style={{ color: brandColor }}
        >
          {item[0]}
        </span>
      )}
      {item}
    </span>
  );
}

const STATS = [
  { value: projects.length, suffix: "", label: "projects shipped", accent: MINT },
  { value: TECH_COUNT, suffix: "+", label: "tools & languages", accent: BLUE },
  { value: roles.length, suffix: "", label: "active role", accent: PURPLE },
];

const TAGLINES = ["Software Engineer", "CS + AI @ Guelph"];

function AnimatedStat({
  value,
  suffix,
  accent,
}: {
  value: number;
  suffix: string;
  accent: string;
}) {
  const mv = useMotionValue(0);
  const [display, setDisplay] = useState(0);
  const rounded = useTransform(mv, (v) => Math.round(v));

  useEffect(() => {
    const controls = animate(mv, value, {
      duration: 1.1,
      delay: 0.3,
      ease: [0.16, 1, 0.3, 1],
    });
    const unsub = rounded.on("change", setDisplay);
    return () => {
      controls.stop();
      unsub();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return (
    <span className="tabular-nums" style={{ color: accent }}>
      {display}
      {suffix}
    </span>
  );
}

function RotatingTagline() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % TAGLINES.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="relative inline-flex h-[1.4em] items-center overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={TAGLINES[index]}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="whitespace-nowrap"
        >
          {TAGLINES[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

const CONTACT_LINKS = [
  {
    label: "Email",
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/yash-gandhi",
    href: LINKEDIN_URL,
  },
  {
    label: "GitHub",
    value: "github.com/YashGandhi07",
    href: GITHUB_URL,
  },
];

function SectionLabel({
  index,
  total,
  label,
  accent,
  icon: Icon,
}: {
  index: number;
  total: number;
  label: string;
  accent: string;
  icon: LucideIcon;
}) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <span
          className="flex h-6 w-6 items-center justify-center rounded-md"
          style={{ background: `${accent}1a`, color: accent }}
        >
          <Icon size={13} strokeWidth={2.2} />
        </span>
        <p
          className="text-[11px] uppercase tracking-[0.25em] text-[#a8b0ac]"
          style={{ fontFamily: mono }}
        >
          {label}
        </p>
      </div>
      <span
        className="text-[10px] tabular-nums text-[#575d5b]"
        style={{ fontFamily: mono }}
      >
        {String(index).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </span>
    </div>
  );
}

export default function AboutMeContent() {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilted, setTilted] = useState(false);

  function handleTiltMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    el.style.setProperty("--rx", `${(0.5 - py) * 6}deg`);
    el.style.setProperty("--ry", `${(px - 0.5) * 8}deg`);
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
  }

  function handleTiltLeave() {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    setTilted(false);
  }

  return (
    <div className="mt-16 pb-24">
      <p
        className="reveal text-xs uppercase tracking-[0.35em] text-[#7dc4e8]"
        style={{ fontFamily: mono, animationDelay: "0ms" }}
      >
        Profile <span className="text-[#6b7470]">/ About Me</span>
      </p>

      <h1
        className="reveal mt-3 text-4xl font-bold tracking-tight text-[#f5f2ec] sm:text-5xl"
        style={{ animationDelay: "60ms" }}
      >
        ABOUT ME
        <span className="cursor-blink ml-1 text-[#7dc4e8]">_</span>
      </h1>

      <div
        className="reveal mt-6 flex flex-wrap items-center gap-x-7 gap-y-2"
        style={{ animationDelay: "110ms" }}
      >
        {STATS.map((stat) => (
          <div key={stat.label} className="flex items-baseline gap-1.5">
            <span className="text-lg font-bold">
              <AnimatedStat value={stat.value} suffix={stat.suffix} accent={stat.accent} />
            </span>
            <span
              className="text-[11px] uppercase tracking-[0.15em] text-[#6b7470]"
              style={{ fontFamily: mono }}
            >
              {stat.label}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-14">
        {/* Identity card — full width */}
        <div
          ref={cardRef}
          className="reveal relative cursor-default overflow-hidden rounded-2xl p-7 transition-transform duration-150 ease-out will-change-transform sm:p-8 lg:[perspective:1200px]"
          style={{
            animationDelay: "180ms",
            background: `linear-gradient(165deg, rgba(245,242,236,0.045), rgba(245,242,236,0.015) 55%, ${BLUE}0d)`,
            border: `1px solid ${tilted ? BLUE : "rgba(245,242,236,0.1)"}`,
            boxShadow: tilted ? `0 20px 40px -20px ${BLUE}40` : "none",
            transform:
              "perspective(1200px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))",
            transformStyle: "preserve-3d",
          }}
          onMouseEnter={() => setTilted(true)}
          onMouseMove={handleTiltMove}
          onMouseLeave={handleTiltLeave}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
            style={{
              opacity: tilted ? 1 : 0,
              background: `radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), ${BLUE}1f, transparent 60%)`,
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-px"
            style={{
              background: `linear-gradient(90deg, transparent, ${BLUE}, transparent)`,
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full blur-3xl"
            style={{ background: `${BLUE}1f` }}
          />

          <div className="relative flex flex-col gap-7 sm:flex-row sm:items-center">
            <div className="group/avatar relative shrink-0 self-center sm:self-auto">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-[1.5rem] opacity-50 blur-2xl transition-opacity duration-500 group-hover/avatar:opacity-80"
                style={{
                  background: `radial-gradient(circle, ${MINT}45 0%, ${BLUE}30 45%, transparent 75%)`,
                }}
              />
              <div
                aria-hidden="true"
                className="absolute -inset-[3px] rounded-[1.15rem] opacity-90 transition-opacity duration-500 group-hover/avatar:opacity-100 sm:rounded-[1.25rem]"
                style={{
                  background: `linear-gradient(135deg, ${BLUE}, ${MINT} 50%, ${PURPLE})`,
                }}
              />
              <div
                className="relative h-40 w-40 overflow-hidden rounded-2xl border transition-transform duration-300 ease-out group-hover/avatar:scale-[1.03] sm:h-44 sm:w-44"
                style={{
                  borderColor: "rgba(5,5,5,0.6)",
                  boxShadow: `0 8px 24px -10px ${BLUE}66`,
                }}
              >
                <Image
                  src="/headshot.png"
                  alt="Yash Gandhi"
                  fill
                  sizes="176px"
                  className="object-cover"
                  style={{ objectPosition: "50% 15%" }}
                  priority
                />
              </div>
              <span
                className="absolute -bottom-2 -right-2 flex h-9 w-9 items-center justify-center rounded-full border-[3px]"
                style={{ borderColor: "#0d0f0e", background: "#0d0f0e" }}
                title="Available"
              >
                <span className="h-3.5 w-3.5 animate-pulse rounded-full bg-[#7fd8ae]" />
              </span>
            </div>

            <div className="min-w-0 flex-1 text-center sm:text-left">
              <h2 className="text-3xl font-bold text-[#f5f2ec] sm:text-4xl">
                Yash Gandhi
              </h2>
              <p className="mt-1 text-base text-[#7dc4e8]">
                <RotatingTagline />
              </p>
              <div
                className="mt-2 flex items-center justify-center gap-1.5 text-xs text-[#a8b0ac] sm:justify-start"
                style={{ fontFamily: mono }}
              >
                <MapPin size={12} className="text-[#6b7470]" />
                {education.location}
              </div>

              <div
                className="mt-4 flex items-center justify-center gap-1.5 text-xs text-[#6b7470] sm:justify-start"
                style={{ fontFamily: mono }}
              >
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#7fd8ae]" />
                open_to_opportunities = true
              </div>

              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#a8b0ac] sm:mx-0">
                Full-stack engineer building AI-powered tools that solve real problems.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:justify-start">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-[#050505] transition-transform duration-150 hover:-translate-y-0.5"
                  style={{ background: MINT }}
                >
                  <Mail size={13} />
                  Get in touch
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Info grid */}
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div
            className="tcard reveal p-6"
            style={{ animationDelay: "240ms" }}
          >
            <SectionLabel
              index={1}
              total={4}
              label="Education"
              accent={MINT}
              icon={GraduationCap}
            />
            <p className="mt-4 font-semibold text-[#f5f2ec]">
              {education.school}
            </p>
            <p className="mt-1 text-sm text-[#a8b0ac]">{education.degree}</p>
            <span
              className="mt-3 inline-block rounded-full border px-2.5 py-1 text-[11px] text-[#7fd8ae]"
              style={{
                borderColor: "rgba(127,216,174,0.3)",
                fontFamily: mono,
              }}
            >
              {education.expected}
            </span>
          </div>

          <div
            className="tcard reveal p-6"
            style={{ animationDelay: "300ms" }}
          >
            <SectionLabel
              index={2}
              total={4}
              label="Experience"
              accent={BLUE}
              icon={Building2}
            />
            <div className="mt-4 flex flex-col gap-4">
              {[...experience].reverse().map((job, i) => (
                <div
                  key={job.company}
                  className="reveal item-lift relative rounded-md border-l py-1 pl-4 pr-2"
                  style={{
                    borderColor: "rgba(125,196,232,0.3)",
                    animationDelay: `${360 + i * 90}ms`,
                  }}
                >
                  <span
                    className="absolute -left-[3.5px] top-2.5 flex h-[6px] w-[6px]"
                  >
                    {job.current ? (
                      <span
                        className="absolute h-full w-full animate-ping rounded-full"
                        style={{ background: `${BLUE}80` }}
                      />
                    ) : null}
                    <span
                      className="relative h-[6px] w-[6px] rounded-full"
                      style={{ background: BLUE }}
                    />
                  </span>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                    <p className="font-semibold text-[#f5f2ec]">
                      {job.title}
                    </p>
                    <span
                      className="text-[11px] text-[#6b7470]"
                      style={{ fontFamily: mono }}
                    >
                      {job.dates}
                    </span>
                  </div>
                  <p className="text-xs text-[#7dc4e8]">{job.company}</p>
                  <p className="mt-1 text-sm text-[#a8b0ac]">{job.location}</p>
                </div>
              ))}
            </div>
          </div>

          <div
            className="tcard reveal p-6 sm:col-span-2"
            style={{ animationDelay: "360ms" }}
          >
            <SectionLabel
              index={3}
              total={4}
              label="Selected Work"
              accent={PURPLE}
              icon={Briefcase}
            />
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              {projects.map((project, i) => {
                const Preview = PREVIEWS[project.name];
                const accent = ACCENTS[i % ACCENTS.length];
                return (
                  <div
                    key={project.name}
                    className="reveal relative overflow-hidden rounded-lg"
                    style={{
                      background: "rgba(255,255,255,0.02)",
                      border: "1px solid rgba(255,255,255,0.06)",
                      animationDelay: `${420 + i * 90}ms`,
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[2px]"
                      style={{ background: accent }}
                    />

                    {Preview ? <Preview /> : null}

                    <div className="p-4">
                      <div className="flex items-center justify-between">
                        <span
                          className="inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[9px] uppercase tracking-[0.1em]"
                          style={{ fontFamily: mono, borderColor: `${accent}40`, color: accent }}
                        >
                          <span
                            className="h-1 w-1 animate-pulse rounded-full"
                            style={{ background: accent }}
                          />
                          {STATUS[project.name]}
                        </span>
                        <span
                          className="text-[10px] tabular-nums text-[#575d5b]"
                          style={{ fontFamily: mono }}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <p className="mt-2.5 font-medium text-[#f5f2ec]">
                        {project.name}
                      </p>
                      <p className="mt-0.5 line-clamp-2 text-sm text-[#a8b0ac]">
                        {project.description}
                      </p>
                      {project.tags ? (
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {project.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border px-2 py-0.5 text-[10px]"
                              style={{
                                fontFamily: mono,
                                borderColor: `${accent}40`,
                                color: accent,
                                background: `${accent}14`,
                              }}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>
            <Link
              href="/projects"
              className="mt-5 inline-flex items-center gap-1 text-xs font-medium text-[#c792ea] transition-colors hover:text-[#e0b8f5]"
            >
              View all projects
              <ArrowUpRight size={13} />
            </Link>
          </div>

          <div
            className="tcard reveal p-6 sm:col-span-2"
            style={{ animationDelay: "420ms" }}
          >
            <SectionLabel
              index={4}
              total={4}
              label="Tech Stack"
              accent={MINT}
              icon={Layers}
            />
            <div className="mt-5 flex flex-col gap-5">
              {STACK_GROUPS.map((group) => {
                const GroupIcon = group.icon;
                return (
                  <div key={group.label}>
                    <div className="flex items-center gap-2">
                      <span
                        className="flex h-6 w-6 items-center justify-center rounded-md"
                        style={{ background: `${group.accent}1a`, color: group.accent }}
                      >
                        <GroupIcon size={13} strokeWidth={2.2} />
                      </span>
                      <span
                        className="text-[11px] uppercase tracking-[0.2em] text-[#a8b0ac]"
                        style={{ fontFamily: mono }}
                      >
                        {group.label}
                      </span>
                      <span
                        className="text-[10px] tabular-nums text-[#575d5b]"
                        style={{ fontFamily: mono }}
                      >
                        {String(group.items.length).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-2 pl-8">
                      {group.items.map((item) => (
                        <StackChip key={item} item={item} accent={group.accent} />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
            <Link
              href="/skills"
              className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#7fd8ae] transition-colors hover:text-[#a6ecca]"
            >
              See full breakdown
              <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>
      </div>

      {/* Closing CTA */}
      <div className="reveal relative mt-8 py-16" style={{ animationDelay: "480ms" }}>
        <div className="grid gap-10 sm:grid-cols-[1.2fr_1fr]">
          <div>
            <p
              className="text-xs uppercase tracking-[0.35em] text-[#6b7470]"
              style={{ fontFamily: mono }}
            >
              Get in touch
            </p>
            <h3 className="mt-3 text-4xl font-bold leading-[1.05] tracking-tight text-[#f5f2ec] sm:text-5xl">
              Let&apos;s work
              <br />
              together.
            </h3>
            <p className="mt-6 max-w-md text-base leading-relaxed text-[#a8b0ac]">
              Open to Software Engineering co-op opportunities starting 2027.
              Always happy to connect.
            </p>
          </div>

          <div className="flex flex-col gap-6">
            {CONTACT_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                className="block"
              >
                <span
                  className="block text-[11px] uppercase tracking-[0.2em] text-[#6b7470]"
                  style={{ fontFamily: mono }}
                >
                  {link.label}
                </span>
                <span className="mt-1 block text-base text-[#f5f2ec] transition-colors duration-150 hover:text-[#7dc4e8]">
                  {link.value}
                </span>
              </a>
            ))}

            <div>
              <span
                className="block text-[11px] uppercase tracking-[0.2em] text-[#6b7470]"
                style={{ fontFamily: mono }}
              >
                Availability
              </span>
              <div className="mt-1 flex items-center gap-2">
                <span className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-[#7fd8ae]" />
                <span className="text-base text-[#f5f2ec]">
                  Open to co-op · 2027
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
