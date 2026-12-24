"use client";

import { useRef, useState } from "react";
import type { ReactNode } from "react";
import { mono } from "@/components/ide/shared";
import { projects } from "@/lib/portfolio-content";
import { ACCENTS, PREVIEWS, STATUS } from "./ProjectPreviews";

function TiltCard({
  children,
  accent,
  delay,
}: {
  children: ReactNode;
  accent: string;
  delay: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [tilted, setTilted] = useState(false);

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    el.style.setProperty("--rx", `${(0.5 - py) * 5}deg`);
    el.style.setProperty("--ry", `${(px - 0.5) * 7}deg`);
  }

  function handleLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    setTilted(false);
  }

  return (
    <div
      className="reveal relative w-full sm:w-[380px]"
      style={{ animationDelay: delay }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-[1.5rem] opacity-0 blur-2xl transition-opacity duration-500"
        style={{ background: `${accent}33`, opacity: tilted ? 1 : 0.35 }}
      />
      <div
        ref={ref}
        className="tcard relative overflow-hidden"
        style={{
          transform: `perspective(1000px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) translateY(${tilted ? "-4px" : "0px"}) scale(${tilted ? 1.015 : 1})`,
          transformStyle: "preserve-3d",
          transition: "transform 0.2s ease-out, border-color 0.25s ease, box-shadow 0.25s ease",
          boxShadow: tilted ? `0 24px 50px -20px ${accent}66` : undefined,
        }}
        onMouseEnter={() => setTilted(true)}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
      >
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-[3px]"
          style={{ background: accent }}
        />
        {children}
      </div>
    </div>
  );
}

export default function ProjectsContent() {
  return (
    <div className="pb-24">
      <p
        className="reveal text-xs uppercase tracking-[0.35em] text-[#6b7470]"
        style={{ fontFamily: mono, animationDelay: "0ms" }}
      >
        Technical Projects
      </p>

      <h1
        className="reveal mt-3 text-5xl font-bold tracking-tight text-[#f5f2ec] sm:text-6xl"
        style={{ animationDelay: "60ms" }}
      >
        What I&apos;ve built.
      </h1>

      <p
        className="reveal mt-4 text-base text-[#a8b0ac]"
        style={{ animationDelay: "110ms" }}
      >
        Machine learning meets full-stack.
      </p>

      <div className="mt-14 flex flex-wrap justify-center gap-8">
        {projects.map((project, i) => {
          const Preview = PREVIEWS[project.name];
          const accent = ACCENTS[i % ACCENTS.length];
          return (
            <TiltCard key={project.name} accent={accent} delay={`${180 + i * 90}ms`}>
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] uppercase tracking-[0.12em]"
                    style={{
                      fontFamily: mono,
                      borderColor: `${accent}40`,
                      color: accent,
                    }}
                  >
                    <span
                      className="h-1.5 w-1.5 animate-pulse rounded-full"
                      style={{ background: accent }}
                    />
                    {STATUS[project.name]}
                  </span>
                  <span
                    className="text-[10px] tabular-nums text-[#575d5b]"
                    style={{ fontFamily: mono }}
                  >
                    {String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                  </span>
                </div>

                <div className="mt-4">{Preview ? <Preview /> : null}</div>

                <h2 className="mt-5 text-xl font-bold text-[#f5f2ec]">
                  {project.name}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#a8b0ac]">
                  {project.description}
                </p>

                {project.tags ? (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border px-2.5 py-1 text-xs"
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

                {project.demo ? (
                  <a
                    href={project.demo.href}
                    className="mt-5 inline-block text-sm underline underline-offset-4"
                    style={{ color: accent }}
                  >
                    {project.demo.label}
                  </a>
                ) : null}
              </div>
            </TiltCard>
          );
        })}
      </div>
    </div>
  );
}
