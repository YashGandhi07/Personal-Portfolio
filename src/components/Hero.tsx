import type { CSSProperties } from "react";
import Image from "next/image";
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL, RESUME_PATH } from "@/lib/contact";
import ScrollLink from "./ScrollLink";
import Skyline from "./Skyline";
import { External, Icon } from "./ui";

const TIMELINE = [
  { label: "Now", text: <>Pursuing <strong>Software Engineering + AI</strong> at the University of Guelph</>, date: "2025 \u2013 2030" },
  {
    label: "Next",
    text: <>Building <ScrollLink to="#personalcloud" className="font-semibold text-white underline decoration-ice/70 underline-offset-4 transition-colors duration-200 hover:decoration-white">PersonalCloud</ScrollLink>, a Distributed Storage &amp; Sync Engine</>,
    date: "Spring 2027",
  },
  { label: "Later", text: <>Seeking a <strong className="whitespace-nowrap">Co-op</strong> in Software <span className="whitespace-nowrap">Engineering &amp; AI</span></>, date: "Summer 2027" },
];

const pill = "inline-flex items-center justify-center gap-[0.55em] rounded-full font-medium transition-[background-color,border-color,scale] duration-200 active:scale-[0.97]";
const solid = `${pill} bg-white font-semibold text-black hover:bg-[#dbeafe]`;
const outline = `${pill} border border-white/30 bg-black/20 text-zinc-100 hover:border-white/70 hover:bg-white/5`;
const button = "h-11 px-3.5 text-sm min-[400px]:px-4 min-[400px]:text-[15px] md:h-[max(2.6rem,calc(var(--u)*3.3))] md:px-[calc(var(--u)*1.55)] md:text-[max(0.9rem,calc(var(--u)*1.24))]";

/** Place in the opening sequence. */
const step = (n: number) => ({ "--step": n }) as CSSProperties;

export default function Hero() {
  return (
    <section id="top" className="hero relative isolate flex min-h-svh flex-col overflow-hidden pb-[92vw] md:h-svh md:min-h-[34rem] md:pb-0">
      <Skyline />

      <header style={step(6)} className="enter relative flex items-center justify-end px-5 pt-5 md:px-[5.2vw] md:pt-[calc(var(--u)*1.35)]">
        <div className="text-sm md:text-[max(0.875rem,calc(var(--u)*1.24))]">
          <External magnet href={RESUME_PATH} className={`${solid} h-10 px-4 md:h-[max(2.6rem,calc(var(--u)*3.3))] md:px-[calc(var(--u)*1.55)]`}>
            <span className="max-sm:hidden">View résumé</span><span className="sm:hidden">Résumé</span> <Icon name="arrow" />
          </External>
        </div>
      </header>

      <div data-hero-text className="relative mt-12 px-5 md:mt-0 md:pl-[5.4vw] md:pt-[calc(var(--u)*11)]">
        <div style={step(0)} className="enter flex items-center gap-4 md:gap-[calc(var(--u)*1.9)]">
          <Image src="/headshot.webp" alt="Portrait of Yash Gandhi" width={512} height={640} priority sizes="(max-width: 767px) 84px, 11vw" className="size-[84px] shrink-0 rounded-full object-cover object-top md:size-[calc(var(--u)*9.3)]" />
          <div>
            <h1 className="whitespace-nowrap text-[clamp(1.6rem,7.6vw,2.5rem)] font-semibold leading-none tracking-[-0.035em] md:text-[max(2rem,calc(var(--u)*3.7))]">Yash Gandhi</h1>
            <p className="mt-2.5 flex items-center gap-2 text-[15px] text-zinc-300 md:mt-[calc(var(--u)*0.9)] md:gap-[calc(var(--u)*0.8)] md:text-[max(1rem,calc(var(--u)*1.5))]">
              <svg viewBox="0 0 24 24" className="size-[1.05em] text-[#bfdbfe]" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M12 1.5a8 8 0 0 0-8 8c0 5.6 8 13 8 13s8-7.4 8-13a8 8 0 0 0-8-8Zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z" />
              </svg>
              Toronto, Canada
            </p>
          </div>
        </div>

        <p style={step(1)} className="enter mt-7 text-balance text-base font-semibold tracking-[-0.01em] md:mt-[calc(var(--u)*2.45)] md:whitespace-nowrap md:text-[max(1.05rem,calc(var(--u)*1.58))]">
          Software Engineering &amp; Artificial Intelligence
        </p>
        <p style={step(2)} className="enter mt-2.5 text-[15px] text-zinc-300 md:mt-[calc(var(--u)*1.05)] md:whitespace-nowrap md:text-[max(0.95rem,calc(var(--u)*1.36))]">
          Engineering full-stack software, scalable backends and AI systems.
        </p>

        <div style={step(3)} className="enter relative z-10 mt-6 flex flex-wrap gap-2 md:mt-[calc(var(--u)*2.7)] md:gap-[calc(var(--u)*1)]">
          <a data-magnet href={`mailto:${CONTACT_EMAIL}`} className={`${solid} ${button}`}>Email me <Icon name="arrow" /></a>
          <External magnet href={GITHUB_URL} className={`${outline} ${button}`}>GitHub <Icon name="branch" /></External>
          <External magnet href={LINKEDIN_URL} className={`${outline} ${button}`}>LinkedIn <Icon name="external" /></External>
        </div>

        {/* The blurred shade dims the city lights behind the words. It has no visible edge. */}
        <ol className="relative isolate mt-8 grid [text-shadow:0_0_6px_#000,0_0_12px_#000] before:absolute before:-inset-x-10 before:-inset-y-4 before:-z-10 before:bg-black/90 before:blur-2xl max-sm:before:hidden sm:w-fit sm:grid-cols-[repeat(3,auto)] md:mt-[calc(var(--u)*2.9)]">
          {TIMELINE.map((t, i) => (
            <li key={t.label} style={step(4 + i * 2)} className="enter flex flex-col border-white/25 py-4 max-sm:first:pt-0 max-sm:not-first:border-t sm:px-[clamp(1rem,calc(var(--u)*1.9),1.75rem)] sm:py-0.5 sm:first:pl-0 sm:last:pr-0 sm:not-first:border-l">
              <p data-decode className="font-mono text-[13px] uppercase leading-4 tracking-[0.18em] text-ice">{t.label}</p>
              <p className="mb-3 mt-2.5 text-base leading-snug text-zinc-300 sm:w-[11.1em] sm:in-[li:nth-child(2)]:w-[12.3em] sm:text-[clamp(14px,calc(var(--u)*1.39),16px)] [&_strong]:font-semibold [&_strong]:text-white">{t.text}</p>
              <p className="mt-auto font-mono text-[13px] leading-4 text-[#b4b4bd]">{t.date}</p>
            </li>
          ))}
        </ol>
      </div>

      <ScrollLink to="#tech" className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-sm text-zinc-200 [text-shadow:0_1px_8px_#000] hover:text-white md:bottom-[calc(var(--u)*2.1)] md:text-[max(0.85rem,calc(var(--u)*1.1))]">
        <Icon name="down" className="nudge size-[1.6em]" />
        Scroll to explore
      </ScrollLink>
    </section>
  );
}
