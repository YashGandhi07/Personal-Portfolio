"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { NeuralNetBackground } from "./hud-effects";

const WORDS = [
  { text: "Welcome", fx: -110, fy: 0, fr: -12 },
  { text: "to", fx: 0, fy: -90, fr: 0 },
  { text: "my", fx: 110, fy: 0, fr: 12 },
  { text: "Portfolio", fx: -130, fy: 50, fr: -10 },
  { text: "Website", fx: 130, fy: 50, fr: 10 },
];

const ENTRANCE_DURATION_MS = 900;
const STAGGER_MS = 260;
const START_DELAY_MS = 650;
const NAVIGATE_DELAY_MS = 340;

export default function WelcomeIntro() {
  const router = useRouter();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [ripple, setRipple] = useState<{ x: number; y: number; key: number } | null>(null);
  const reducedMotionRef = useRef(false);
  const navigatingRef = useRef(false);

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
  }, []);

  function handleMouseMove(e: React.MouseEvent) {
    if (reducedMotionRef.current) return;
    const px = e.clientX / window.innerWidth - 0.5;
    const py = e.clientY / window.innerHeight - 0.5;
    setTilt({ rx: -py * 8, ry: px * 10 });
  }

  function handleMouseLeave() {
    setTilt({ rx: 0, ry: 0 });
  }

  function activate(x: number, y: number) {
    if (navigatingRef.current) return;
    navigatingRef.current = true;
    setRipple({ x, y, key: Date.now() });
    const delay = reducedMotionRef.current ? 0 : NAVIGATE_DELAY_MS;
    setTimeout(() => router.push("/browse"), delay);
  }

  function handleClick(e: React.MouseEvent) {
    activate(e.clientX, e.clientY);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      activate(window.innerWidth / 2, window.innerHeight / 2);
    }
  }

  function wordStyle(index: number, fx: number, fy: number, fr: number): React.CSSProperties {
    const entranceDelay = START_DELAY_MS + index * STAGGER_MS;
    const floatDelay = entranceDelay + ENTRANCE_DURATION_MS;
    return {
      "--fx": `${fx}px`,
      "--fy": `${fy}px`,
      "--fr": `${fr}deg`,
      animationName: "word-fly-in, word-float",
      animationDuration: `${ENTRANCE_DURATION_MS}ms, 3.6s`,
      animationTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1), ease-in-out",
      animationDelay: `${entranceDelay}ms, ${floatDelay}ms`,
      animationIterationCount: "1, infinite",
      animationFillMode: "forwards, none",
    } as React.CSSProperties;
  }

  return (
    <div
      role="link"
      tabIndex={0}
      aria-label="View portfolio"
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-screen cursor-pointer flex-col items-center justify-center overflow-hidden px-6 text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
    >
      <NeuralNetBackground />

      {ripple && (
        <span
          key={ripple.key}
          aria-hidden="true"
          className="tap-ripple"
          style={{ left: ripple.x, top: ripple.y }}
        />
      )}

      <div
        className="relative z-10 flex flex-col items-center"
        style={{
          transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: "transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
          transformStyle: "preserve-3d",
        }}
      >
        <div className="flex items-center gap-4">
          <span className="icon-badge icon-badge-1 flex h-14 w-14 items-center justify-center rounded-full border border-white/15 text-white/80">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="icon-draw">
              <path
                d="M9 18L3 12L9 6M15 6L21 12L15 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength="1"
                style={{ animationDelay: "350ms" }}
              />
            </svg>
          </span>

          <span className="icon-badge icon-badge-2 flex h-14 w-14 items-center justify-center rounded-full border border-white/15 text-white/80">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="icon-draw">
              <circle
                cx="12"
                cy="8"
                r="4"
                stroke="currentColor"
                strokeWidth="2"
                pathLength="1"
                style={{ animationDelay: "500ms" }}
              />
              <path
                d="M4 20c0-3.3 3.6-6 8-6s8 2.7 8 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                pathLength="1"
                style={{ animationDelay: "600ms" }}
              />
            </svg>
          </span>

          <span className="icon-badge icon-badge-3 flex h-14 w-14 items-center justify-center rounded-full border border-white/15 text-white/80">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="icon-draw">
              <circle
                cx="12"
                cy="12"
                r="9"
                stroke="currentColor"
                strokeWidth="2"
                pathLength="1"
                style={{ animationDelay: "650ms" }}
              />
              <path
                d="M3 12H21M12 3C14.5 5.7 15.8 8.8 15.8 12C15.8 15.2 14.5 18.3 12 21C9.5 18.3 8.2 15.2 8.2 12C8.2 8.8 9.5 5.7 12 3Z"
                stroke="currentColor"
                strokeWidth="2"
                pathLength="1"
                style={{ animationDelay: "750ms" }}
              />
            </svg>
          </span>
        </div>

        <h1
          className="mt-10 w-full max-w-[70vw] text-[clamp(2.25rem,5.5vw,4.5rem)] font-semibold leading-[1.1] tracking-[-0.01em] text-white"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          <span className="flex flex-wrap justify-center gap-x-[0.35em]">
            {WORDS.slice(0, 3).map((w, i) => (
              <span key={w.text} className="word-flip" style={wordStyle(i, w.fx, w.fy, w.fr)}>
                {w.text}
              </span>
            ))}
          </span>
          <span className="flex flex-wrap justify-center gap-x-[0.35em]">
            {WORDS.slice(3).map((w, i) => (
              <span key={w.text} className="word-flip" style={wordStyle(i + 3, w.fx, w.fy, w.fr)}>
                {w.text}
              </span>
            ))}
          </span>
        </h1>

        <p className="tap-hint mt-8 text-xs uppercase tracking-[0.3em] text-white/40">
          Tap anywhere to continue
        </p>
      </div>
    </div>
  );
}
