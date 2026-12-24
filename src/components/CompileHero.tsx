"use client";

import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";
import {
  bio,
  CONTACT_EMAIL,
  projects,
  RESUME_PATH,
  roles,
} from "@/lib/portfolio-content";

type PromptKey = "about" | "experience" | "projects" | "contact" | "resume" | "fallback";

function resolvePrompt(raw: string): PromptKey {
  const q = raw.toLowerCase().trim();
  if (!q) return "fallback";
  if (/\b(about|who)\b/.test(q)) return "about";
  if (/\b(experience|work)\b/.test(q)) return "experience";
  if (/\bprojects?\b/.test(q)) return "projects";
  if (/\b(contact|email)\b/.test(q)) return "contact";
  if (/\bresume\b/.test(q)) return "resume";
  return "fallback";
}

function ResponseBody({ kind }: { kind: PromptKey }) {
  if (kind === "about") {
    return <p className="whitespace-pre-line text-[15px] leading-relaxed text-[#a8b0ac]">{bio}</p>;
  }

  if (kind === "experience") {
    return (
      <ul className="space-y-4">
        {roles.map((role) => (
          <li key={`${role.title}-${role.dates}`}>
            <p className="text-sm font-medium text-[#f5f2ec]">
              {role.title}{" "}
              <span className="text-[#a8b0ac]">· {role.org}</span>
            </p>
            <p
              className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#6b7470]"
              style={{ fontFamily: "var(--font-jetbrains-mono), ui-monospace, monospace" }}
            >
              {role.dates}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#a8b0ac]">
              {role.detail}
            </p>
          </li>
        ))}
      </ul>
    );
  }

  if (kind === "projects") {
    return (
      <ul className="space-y-4">
        {projects.map((project) => (
          <li key={project.name}>
            <p className="text-sm font-medium text-[#7fd8ae]">{project.name}</p>
            <p className="mt-1 text-sm leading-relaxed text-[#a8b0ac]">
              {project.description}
            </p>
          </li>
        ))}
      </ul>
    );
  }

  if (kind === "contact") {
    return (
      <div className="space-y-2 text-sm">
        <p className="text-[#a8b0ac]">
          Email{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-[#7fd8ae] hover:opacity-80"
          >
            {CONTACT_EMAIL}
          </a>
        </p>
        <p>
          <a href="/connect" className="text-[#7dc4e8] hover:opacity-80">
            Let&apos;s Connect →
          </a>
        </p>
      </div>
    );
  }

  if (kind === "resume") {
    return (
      <p className="text-sm text-[#a8b0ac]">
        <a
          href={RESUME_PATH}
          download
          className="text-[#7fd8ae] hover:opacity-80"
        >
          Download resume
        </a>
      </p>
    );
  }

  return (
    <p className="text-sm leading-relaxed text-[#a8b0ac]">
      Try asking about my experience, projects, or how to get in touch.
    </p>
  );
}

export default function CompileHero({ showBack = false }: { showBack?: boolean }) {
  const [query, setQuery] = useState("");
  const [submitted, setSubmitted] = useState("");
  const kind = useMemo(
    () => (submitted ? resolvePrompt(submitted) : null),
    [submitted]
  );

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(query.trim());
  };

  return (
    <section
      className="relative min-h-screen overflow-hidden bg-black"
      style={{ fontFamily: "var(--font-display), Inter, system-ui, sans-serif" }}
    >
      {showBack ? (
        <Link
          href="/"
          className="absolute left-6 top-6 z-20 text-sm font-medium tracking-wide text-[#f5f2ec] transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:left-8 sm:top-8"
        >
          Back
        </Link>
      ) : null}

      <div className="relative mx-auto flex min-h-screen max-w-5xl flex-col items-center px-6 pb-16 pt-24 sm:pt-28">
        <h1 className="sr-only">Portfolio</h1>

        <div className="relative w-full max-w-xl">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[16rem] w-[min(90vw,36rem)] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 blur-3xl motion-reduce:opacity-40"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(127,216,174,0.28) 0%, rgba(125,196,232,0.16) 38%, transparent 70%)",
            }}
          />

          <form
            onSubmit={onSubmit}
            className="relative flex w-full items-center gap-2 rounded-full border px-4 py-2 sm:px-5 sm:py-2.5"
            style={{
              background: "#0b0b0b",
              borderColor: "rgba(255,255,255,0.09)",
            }}
          >
          <label htmlFor="compile-prompt" className="sr-only">
            Ask about me
          </label>
          <input
            id="compile-prompt"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Ask about me — try 'experience', 'projects', or 'contact'"
            className="min-w-0 flex-1 bg-transparent text-sm text-[#f5f2ec] outline-none placeholder:text-[#6b7470]"
            autoComplete="off"
          />
          <button
            type="submit"
            aria-label="Send"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#7fd8ae] text-black transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7fd8ae]"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </form>

        {kind ? (
          <div
            key={submitted}
            className="compile-response relative mt-6 w-full max-w-xl rounded-2xl border-l-2 px-5 py-4"
            style={{
              background: "#0b0b0b",
              borderColor: "rgba(255,255,255,0.09)",
              borderLeftColor: "#7fd8ae",
            }}
          >
            <p
              className="mb-3 text-[10px] uppercase tracking-[0.28em] text-[#6b7470]"
              style={{
                fontFamily: "var(--font-jetbrains-mono), ui-monospace, monospace",
              }}
            >
              {kind === "fallback" ? "Try again" : kind}
            </p>
            <ResponseBody kind={kind} />
          </div>
        ) : null}
        </div>

        <div className="relative mt-auto flex w-full justify-center pt-16">
          <a
            href="/connect"
            className="rounded-full px-8 py-3 text-sm font-medium text-[#f5f2ec] transition-colors hover:border-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7fd8ae]"
            style={{ border: "1px solid rgba(255,255,255,0.09)" }}
          >
            Let&apos;s Connect
          </a>
        </div>
      </div>
    </section>
  );
}
