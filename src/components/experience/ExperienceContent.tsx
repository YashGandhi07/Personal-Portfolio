"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { mono } from "@/components/ide/shared";
import { experience } from "@/lib/portfolio-content";

const NEUTRAL = "#f5f2ec";

export default function ExperienceContent() {
  const [active, setActive] = useState<number | null>(null);
  const timeline = [...experience].reverse();
  const currentIndex = timeline.findIndex((e) => e.current);
  const n = timeline.length;
  const centerOf = (i: number) => ((i + 0.5) / n) * 100;
  const nowPosition =
    currentIndex === -1
      ? null
      : currentIndex < n - 1
        ? (centerOf(currentIndex) + centerOf(currentIndex + 1)) / 2
        : (centerOf(currentIndex - 1) + centerOf(currentIndex)) / 2;

  return (
    <div className="flex min-h-[85vh] flex-col justify-center pb-24">
      <p
        className="reveal text-xs uppercase tracking-[0.35em] text-[#6b7470]"
        style={{ fontFamily: mono, animationDelay: "0ms" }}
      >
        Experience
      </p>

      <h1
        className="reveal mt-3 text-5xl font-bold tracking-tight text-[#f5f2ec] sm:text-6xl"
        style={{ animationDelay: "60ms" }}
      >
        Where I&apos;ve worked.
      </h1>

      <div
        className="reveal mt-28 hidden sm:block"
        style={{ animationDelay: "160ms" }}
      >
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 overflow-hidden"
          >
            <div
              className="h-full w-full"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(245,242,236,0.18) 10%, rgba(245,242,236,0.18) 90%, transparent)",
              }}
            />
          </div>

          {nowPosition !== null ? (
            <div
              className="absolute top-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
              style={{ left: `${nowPosition}%` }}
            >
              <span
                className="mb-2 text-xs uppercase tracking-[0.2em] text-[#6b7470]"
                style={{ fontFamily: mono }}
              >
                Now
              </span>
              <span className="h-6 w-px" style={{ background: "rgba(245,242,236,0.35)" }} />
            </div>
          ) : null}

          <div className="relative grid" style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }}>
            {timeline.map((entry, i) => {
              const above = i % 2 === 0;
              const accent = NEUTRAL;
              const isActive = active === i;
              const hasDetails = entry.bullets.length > 0;

              const card = (
                <button
                  type="button"
                  disabled={!hasDetails}
                  onClick={() => setActive(isActive ? null : i)}
                  className="group flex flex-col items-center rounded-lg text-center transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/25 disabled:cursor-default"
                  style={{ transform: isActive ? "translateY(-1px)" : "none" }}
                >
                  <p
                    className="text-xl font-semibold transition-colors duration-200"
                    style={{ color: isActive ? accent : "#f5f2ec" }}
                  >
                    {entry.company}
                  </p>
                  <p className="mt-1 text-lg text-[#a8b0ac]">{entry.title}</p>
                  {entry.org ? (
                    <p className="mt-0.5 text-base text-[#a8b0ac]">{entry.org}</p>
                  ) : null}
                  <p
                    className="mt-2 text-sm tabular-nums text-[#6b7470]"
                    style={{ fontFamily: mono }}
                  >
                    {entry.dates}
                  </p>
                  {hasDetails ? (
                    <ChevronDown
                      size={16}
                      className="mt-2.5 transition-transform duration-200"
                      style={{
                        color: accent,
                        opacity: 0.7,
                        transform: isActive ? "rotate(180deg)" : "none",
                      }}
                    />
                  ) : null}
                </button>
              );

              return (
                <div key={entry.company} className="relative flex flex-col items-center px-5">
                  <div className="flex h-44 items-end pb-10">{above ? card : null}</div>

                  <span
                    className="group relative flex h-6 w-6 items-center justify-center rounded-full border-2 transition-all duration-300"
                    style={{
                      borderColor: accent,
                      background: entry.current || isActive ? "transparent" : accent,
                      boxShadow: isActive ? `0 0 20px ${accent}80` : "none",
                      transform: isActive ? "scale(1.25)" : "scale(1)",
                    }}
                  >
                    {entry.current ? (
                      <span
                        className="absolute h-full w-full animate-ping rounded-full"
                        style={{ background: `${accent}55` }}
                      />
                    ) : null}
                  </span>
                  <span
                    className="mt-4 text-sm uppercase tracking-[0.2em] transition-colors duration-200"
                    style={{ fontFamily: mono, color: isActive ? accent : "#6b7470" }}
                  >
                    {entry.category}
                  </span>

                  <div className="flex h-44 items-start pt-10">{!above ? card : null}</div>
                </div>
              );
            })}
          </div>
        </div>

        {timeline.map((entry, i) => {
          if (active !== i || entry.bullets.length === 0) return null;
          const accent = NEUTRAL;
          return (
            <div
              key={entry.company}
              className="mx-auto mt-10 max-w-3xl rounded-2xl border p-8"
              style={{
                borderColor: `${accent}33`,
                background: `linear-gradient(165deg, ${accent}0f, rgba(245,242,236,0.02))`,
              }}
            >
              <p className="text-base font-semibold" style={{ color: accent }}>
                {entry.title} · {entry.company}
              </p>
              <ul className="mt-4 flex flex-col gap-3">
                {entry.bullets.map((bullet, bi) => (
                  <li key={bi} className="flex gap-3 text-base leading-relaxed text-[#a8b0ac]">
                    <span
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ background: accent }}
                    />
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {/* Mobile fallback */}
      <div className="mt-14 flex flex-col gap-8 sm:hidden">
        {timeline.map((entry) => {
          const accent = NEUTRAL;
          return (
            <div key={entry.company} className="border-l pl-5" style={{ borderColor: `${accent}55` }}>
              <p className="font-semibold" style={{ color: accent }}>
                {entry.company}
              </p>
              <p className="mt-0.5 text-sm text-[#a8b0ac]">{entry.title}</p>
              {entry.org ? <p className="mt-0.5 text-sm text-[#a8b0ac]">{entry.org}</p> : null}
              <p className="mt-1 text-[13px] tabular-nums text-[#6b7470]" style={{ fontFamily: mono }}>
                {entry.dates}
              </p>
              <p
                className="mt-1 text-[11px] uppercase tracking-[0.2em] text-[#6b7470]"
                style={{ fontFamily: mono }}
              >
                {entry.category}
              </p>
              {entry.bullets.length > 0 ? (
                <ul className="mt-3 flex flex-col gap-2">
                  {entry.bullets.map((bullet, bi) => (
                    <li key={bi} className="flex gap-2.5 text-sm leading-relaxed text-[#a8b0ac]">
                      <span
                        className="mt-2 h-1 w-1 shrink-0 rounded-full"
                        style={{ background: accent }}
                      />
                      {bullet}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
