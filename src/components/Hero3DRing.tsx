"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { NeuralNetBackground, HudCorners } from "./hud-effects";

type Panel = {
  num: string;
  title: string;
  desc: string;
  href: string;
  icon: React.ReactNode;
};

const iconProps = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
} as const;

const PANELS: Panel[] = [
  {
    num: "01",
    title: "About Me",
    desc: "Who I am, in short.",
    href: "/about-me",
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20c0-3.3 3.6-6 8-6s8 2.7 8 6" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Experience",
    desc: "Where I've worked.",
    href: "/experience",
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        <path d="M3 12h18" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Projects",
    desc: "Things I've built.",
    href: "/projects",
    icon: (
      <svg {...iconProps}>
        <path d="M9 18L3 12L9 6M15 6L21 12L15 18" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "Skills",
    desc: "Languages & tools.",
    href: "/skills",
    icon: (
      <svg {...iconProps}>
        <path d="M12 3L3 8l9 5 9-5-9-5Z" strokeLinejoin="round" />
        <path d="M3 12l9 5 9-5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M3 16l9 5 9-5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    num: "05",
    title: "Portfolio",
    desc: "Browse everything.",
    href: "/browse",
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="3" width="8" height="8" rx="1" />
        <rect x="13" y="3" width="8" height="8" rx="1" />
        <rect x="3" y="13" width="8" height="8" rx="1" />
        <rect x="13" y="13" width="8" height="8" rx="1" />
      </svg>
    ),
  },
  {
    num: "06",
    title: "Connect",
    desc: "Get in touch.",
    href: "/connect",
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 7l9 6 9-6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

const PANEL_WIDTH = 340;
const PANEL_HEIGHT = 220;
const PANEL_COUNT = PANELS.length;
const STEP_DEG = 360 / PANEL_COUNT;
const RADIUS = Math.round(PANEL_WIDTH / 2 / Math.tan(Math.PI / PANEL_COUNT));

const AUTO_DEG_PER_SEC = 8;
const DRAG_SENSITIVITY = 0.3;
const DRAG_THRESHOLD_PX = 2;
const CLICK_MAX_DURATION_MS = 250;
const MOMENTUM_DECAY = 0.94;
const MOMENTUM_MIN_VELOCITY = 2;
const MIN_FACING = Math.cos((STEP_DEG / 2) * (Math.PI / 180));

function normalizeAngle(deg: number) {
  let a = deg % 360;
  if (a > 180) a -= 360;
  if (a < -180) a += 360;
  return a;
}

function PanelContent({ panel }: { panel: Panel }) {
  return (
    <>
      <div className="flex items-center justify-between">
        <span
          className="text-xs text-[#6b7470]"
          style={{ fontFamily: "var(--font-jetbrains-mono)" }}
        >
          {panel.num}
        </span>
        <span className="text-[#6b7470]">{panel.icon}</span>
      </div>
      <div>
        <h2
          className="text-lg text-[#f5f2ec]"
          style={{ fontFamily: "var(--font-fraunces)" }}
        >
          {panel.title}
        </h2>
        <p
          className="mt-1 text-xs text-[#a8b0ac]"
          style={{ fontFamily: "var(--font-jetbrains-mono)" }}
        >
          {panel.desc}
        </p>
      </div>
    </>
  );
}

export default function Hero3DRing() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [terminalText, setTerminalText] = useState("");
  const [rotation, setRotation] = useState(0);
  const rotationRef = useRef(0);
  const draggingRef = useRef(false);
  const dragStartX = useRef(0);
  const dragStartRotation = useRef(0);
  const movedRef = useRef(false);
  const pointerDownTimeRef = useRef(0);
  const pendingHrefRef = useRef<string | null>(null);
  const pointerNavHandledRef = useRef(false);
  const reducedMotionRef = useRef(false);

  const lastPointerX = useRef(0);
  const lastPointerTime = useRef(0);
  const velocityRef = useRef(0);
  const steppingRef = useRef(false);

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
  }, []);

  const terminalIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [terminalFocused, setTerminalFocused] = useState(false);

  useEffect(() => {
    const full = "i_am_in_the_system";
    if (reducedMotionRef.current) {
      setTerminalText(full);
      return;
    }
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setTerminalText(full.slice(0, i));
      if (i >= full.length) clearInterval(id);
    }, 70);
    terminalIntervalRef.current = id;
    return () => clearInterval(id);
  }, []);

  function handleTerminalFocus() {
    setTerminalFocused(true);
    if (terminalIntervalRef.current) {
      clearInterval(terminalIntervalRef.current);
      terminalIntervalRef.current = null;
    }
    setTerminalText("");
  }

  function handleTerminalKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      const q = terminalText.trim();
      if (q) {
        window.open(
          `https://www.google.com/search?q=${encodeURIComponent(q)}`,
          "_blank",
          "noopener,noreferrer"
        );
      }
    }
  }

  useEffect(() => {
    function handleGlobalKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      if (e.key === "/" && !isTyping) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, []);

  useEffect(() => {
    let raf: number;
    let last = performance.now();

    function tick(now: number) {
      const dt = (now - last) / 1000;
      last = now;

      if (!draggingRef.current && !steppingRef.current && !reducedMotionRef.current) {
        if (Math.abs(velocityRef.current) > MOMENTUM_MIN_VELOCITY) {
          rotationRef.current += velocityRef.current * dt;
          velocityRef.current *= MOMENTUM_DECAY;
        } else {
          velocityRef.current = 0;
          rotationRef.current += AUTO_DEG_PER_SEC * dt;
        }
        setRotation(rotationRef.current);
      }
      raf = requestAnimationFrame(tick);
    }

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    draggingRef.current = true;
    movedRef.current = false;
    velocityRef.current = 0;
    dragStartX.current = e.clientX;
    dragStartRotation.current = rotationRef.current;
    lastPointerX.current = e.clientX;
    lastPointerTime.current = performance.now();
    pointerDownTimeRef.current = performance.now();

    const anchor = (e.target as HTMLElement).closest("a[href]");
    pendingHrefRef.current = anchor?.getAttribute("href") ?? null;

    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!draggingRef.current) return;
    const dx = e.clientX - dragStartX.current;
    if (Math.abs(dx) > DRAG_THRESHOLD_PX) movedRef.current = true;
    const next = dragStartRotation.current + dx * DRAG_SENSITIVITY;
    rotationRef.current = next;
    setRotation(next);

    const now = performance.now();
    const dt = (now - lastPointerTime.current) / 1000;
    if (dt > 0) {
      const instantVelocity =
        ((e.clientX - lastPointerX.current) * DRAG_SENSITIVITY) / dt;
      velocityRef.current = velocityRef.current * 0.7 + instantVelocity * 0.3;
    }
    lastPointerX.current = e.clientX;
    lastPointerTime.current = now;
  }

  function handlePointerUp() {
    draggingRef.current = false;
    const heldMs = performance.now() - pointerDownTimeRef.current;
    const wasQuickTap = !movedRef.current && heldMs < CLICK_MAX_DURATION_MS;
    if (wasQuickTap && pendingHrefRef.current) {
      pointerNavHandledRef.current = true;
      router.push(pendingHrefRef.current);
    }
    pendingHrefRef.current = null;
  }

  function stepRotate(direction: 1 | -1) {
    const start = rotationRef.current;
    const target = start + direction * STEP_DEG;

    if (reducedMotionRef.current) {
      rotationRef.current = target;
      setRotation(target);
      return;
    }

    velocityRef.current = 0;
    steppingRef.current = true;
    const duration = 350;
    const startTime = performance.now();

    function animate(now: number) {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      rotationRef.current = start + (target - start) * eased;
      setRotation(rotationRef.current);
      if (t < 1) {
        requestAnimationFrame(animate);
      } else {
        steppingRef.current = false;
      }
    }
    requestAnimationFrame(animate);
  }

  function handlePanelClick(e: React.MouseEvent) {
    const heldMs = performance.now() - pointerDownTimeRef.current;
    if (movedRef.current || heldMs >= CLICK_MAX_DURATION_MS) {
      e.preventDefault();
      return;
    }
    if (pointerNavHandledRef.current) {
      pointerNavHandledRef.current = false;
      e.preventDefault();
    }
  }

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return PANELS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    setHighlightedIndex(0);
  }, [query]);

  function handleSearchKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (matches.length > 0) {
        setHighlightedIndex((prev) => (prev + 1) % matches.length);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (matches.length > 0) {
        setHighlightedIndex((prev) => (prev - 1 + matches.length) % matches.length);
      }
    } else if (e.key === "Enter" && matches.length > 0) {
      router.push(matches[highlightedIndex]?.href ?? matches[0].href);
    } else if (e.key === "Escape") {
      setQuery("");
      e.currentTarget.blur();
    }
  }

  function highlightMatch(text: string, q: string) {
    if (!q) return text;
    const idx = text.toLowerCase().indexOf(q.toLowerCase());
    if (idx === -1) return text;
    return (
      <>
        {text.slice(0, idx)}
        <span className="text-[#7dc4e8]">{text.slice(idx, idx + q.length)}</span>
        {text.slice(idx + q.length)}
      </>
    );
  }

  const facings = PANELS.map((_, i) =>
    Math.cos((normalizeAngle(rotation + i * STEP_DEG) * Math.PI) / 180)
  );
  const maxFacing = Math.max(...facings);
  const activeIndex = facings.indexOf(maxFacing);
  const focusT = Math.min(
    1,
    Math.max(0, (maxFacing - MIN_FACING) / (1 - MIN_FACING))
  );
  const glowOpacity = 0.16 + 0.34 * focusT;
  const displayDeg = Math.round(((rotation % 360) + 360) % 360);

  return (
    <div className="relative flex min-h-screen select-none flex-col items-center justify-center overflow-hidden px-6 py-24">
      <NeuralNetBackground />

      <div
        className="reveal fixed right-6 top-[20%] z-20 hidden w-60 -translate-y-1/2 overflow-hidden rounded-lg border sm:block"
        style={{
          borderColor: "rgba(245,242,236,0.12)",
          background: "rgba(8,10,12,0.85)",
          backdropFilter: "blur(12px)",
          animationDelay: "600ms",
        }}
      >
        <div
          className="flex items-center gap-1.5 border-b px-3 py-2"
          style={{ borderColor: "rgba(245,242,236,0.08)" }}
        >
          <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
          <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
          <span className="h-2 w-2 rounded-full bg-[#28c840]" />
          <span
            className="ml-1.5 text-[10px] text-[#6b7470]"
            style={{ fontFamily: "var(--font-jetbrains-mono)" }}
          >
            session
          </span>
        </div>
        <div
          className="flex items-center px-3 py-2.5 text-[11px] text-[#7fd8ae]"
          style={{ fontFamily: "var(--font-jetbrains-mono)" }}
        >
          <span className="mr-1 shrink-0">$</span>
          <input
            value={terminalText}
            onChange={(e) => setTerminalText(e.target.value)}
            onFocus={handleTerminalFocus}
            onBlur={() => setTerminalFocused(false)}
            onKeyDown={handleTerminalKeyDown}
            placeholder="search google..."
            spellCheck={false}
            className="min-w-0 flex-1 bg-transparent text-[#7fd8ae] outline-none placeholder:text-[#3d4744]"
          />
          {!terminalFocused && (
            <span className="cursor-blink shrink-0">_</span>
          )}
        </div>
      </div>

      <div className="reveal relative z-10 text-center" style={{ animationDelay: "0ms" }}>
        <p
          className="text-sm uppercase tracking-[0.3em] text-[#a8b0ac]"
          style={{ fontFamily: "var(--font-jetbrains-mono)" }}
        >
          Software Engineer — CS · AI
        </p>
        <p
          className="mt-2 text-sm tracking-[0.15em] text-[#6b7470]"
          style={{ fontFamily: "var(--font-jetbrains-mono)" }}
        >
          <span className="mr-1.5 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-[#7fd8ae] align-middle" />
          <span className="align-middle">system.ready()</span>
          <span className="cursor-blink align-middle">_</span>
        </p>
      </div>

      <div
        className="reveal relative z-10 mt-20 h-[280px] w-full max-w-[720px] touch-none"
        style={{ perspective: "1200px", animationDelay: "150ms" }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
      >
        <HudCorners />

        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-8 right-0 text-[10px] tabular-nums text-[#6b7470]"
          style={{ fontFamily: "var(--font-jetbrains-mono)" }}
        >
          ROT {String(displayDeg).padStart(3, "0")}°
        </span>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[70px] transition-opacity duration-500"
          style={{
            width: 460,
            height: 280,
            background:
              "radial-gradient(ellipse at center, rgba(125,196,232,0.5) 0%, rgba(127,216,174,0.25) 45%, transparent 75%)",
            opacity: glowOpacity,
          }}
        />

        <div
          className="absolute left-1/2 top-1/2"
          style={{
            width: PANEL_WIDTH,
            height: PANEL_HEIGHT,
            transformStyle: "preserve-3d",
            transform: `translate(-50%, -50%) rotateY(${rotation}deg)`,
          }}
        >
          {PANELS.map((panel, i) => {
            const opacity = Math.max(0.1, 0.1 + 0.9 * Math.max(0, facings[i]));
            const isActive = i === activeIndex;

            return (
              <Link
                key={panel.href}
                href={panel.href}
                onClickCapture={handlePanelClick}
                className="group absolute inset-0 flex cursor-grab flex-col justify-between border p-5 backdrop-blur-sm transition-[background-color,box-shadow,transform,border-color] duration-500 ease-out hover:scale-[1.015] hover:bg-[#f5f2ec]/[0.05] hover:shadow-[0_0_50px_rgba(245,242,236,0.07)] active:cursor-grabbing"
                style={{
                  borderColor: isActive
                    ? "rgba(125,196,232,0.35)"
                    : "rgba(245,242,236,0.14)",
                  background: isActive
                    ? "rgba(125,196,232,0.05)"
                    : "rgba(245,242,236,0.03)",
                  boxShadow: isActive
                    ? `0 0 ${40 * focusT}px rgba(125,196,232,${0.12 * focusT})`
                    : "none",
                  opacity,
                  transform: `rotateY(${i * STEP_DEG}deg) translateZ(${RADIUS}px)`,
                  backfaceVisibility: "hidden",
                }}
              >
                <PanelContent panel={panel} />
              </Link>
            );
          })}
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-full -translate-x-1/2"
          style={{
            width: PANEL_WIDTH,
            height: PANEL_HEIGHT,
            marginTop: 30,
            perspective: "1200px",
            transform: "scaleY(-1)",
            transformOrigin: "top",
            opacity: 0.22,
            maskImage: "linear-gradient(to bottom, black, transparent 70%)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent 70%)",
            filter: "blur(1px)",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              transformStyle: "preserve-3d",
              transform: `rotateY(${rotation}deg)`,
            }}
          >
            {PANELS.map((panel, i) => {
              const opacity = Math.max(0.1, 0.1 + 0.9 * Math.max(0, facings[i]));
              return (
                <div
                  key={panel.href}
                  className="absolute inset-0 flex flex-col justify-between border p-5"
                  style={{
                    borderColor: "rgba(245,242,236,0.1)",
                    background: "rgba(245,242,236,0.02)",
                    opacity,
                    transform: `rotateY(${i * STEP_DEG}deg) translateZ(${RADIUS}px)`,
                    backfaceVisibility: "hidden",
                  }}
                >
                  <PanelContent panel={panel} />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div
        className="reveal relative z-10 mt-14 flex items-center gap-4"
        style={{ animationDelay: "300ms" }}
      >
        <button
          type="button"
          aria-label="Rotate to previous panel"
          onClick={() => stepRotate(-1)}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-[#a8b0ac] transition-colors hover:border-[#7dc4e8]/50 hover:text-[#7dc4e8]"
          style={{ borderColor: "rgba(245,242,236,0.14)" }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M15 6L9 12L15 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <div className="flex items-center gap-2">
          {PANELS.map((panel, i) => (
            <span
              key={panel.href}
              className="rounded-full transition-all duration-500"
              style={{
                width: i === activeIndex ? 16 : 5,
                height: 5,
                background:
                  i === activeIndex
                    ? "#7dc4e8"
                    : "rgba(245,242,236,0.25)",
              }}
            />
          ))}
        </div>

        <button
          type="button"
          aria-label="Rotate to next panel"
          onClick={() => stepRotate(1)}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-[#a8b0ac] transition-colors hover:border-[#7dc4e8]/50 hover:text-[#7dc4e8]"
          style={{ borderColor: "rgba(245,242,236,0.14)" }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M9 6L15 12L9 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      <p
        className="reveal relative z-10 mt-6 text-[11px] uppercase tracking-[0.25em] text-[#6b7470]"
        style={{ fontFamily: "var(--font-jetbrains-mono)", animationDelay: "400ms" }}
      >
        Drag from the left, or use the arrows, to rotate
      </p>

      <div
        className="reveal relative z-10 mt-8 w-full max-w-xl"
        style={{ animationDelay: "500ms" }}
      >
        <div
          className="flex items-center gap-3 rounded-lg border px-5 py-4 transition-colors duration-300"
          style={{
            borderColor: focused
              ? "rgba(125,196,232,0.5)"
              : "rgba(245,242,236,0.14)",
            background: "rgba(245,242,236,0.03)",
            boxShadow: focused ? "0 0 30px rgba(125,196,232,0.12)" : "none",
          }}
        >
          <span
            className="shrink-0 text-lg text-[#7dc4e8]"
            style={{ fontFamily: "var(--font-jetbrains-mono)" }}
          >
            ❯
          </span>
          <input
            ref={searchInputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleSearchKeyDown}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="jump_to --about, projects, skills, connect..."
            spellCheck={false}
            className="min-w-0 flex-1 bg-transparent text-lg text-[#f5f2ec] outline-none placeholder:text-[#575d5b]"
            style={{ fontFamily: "var(--font-jetbrains-mono)" }}
          />
          {!query && !focused && (
            <span
              className="shrink-0 rounded border px-2 py-1 text-xs text-[#6b7470]"
              style={{
                fontFamily: "var(--font-jetbrains-mono)",
                borderColor: "rgba(245,242,236,0.14)",
              }}
            >
              /
            </span>
          )}
          {(query || focused) && (
            <span className="cursor-blink shrink-0 text-[#6b7470]">_</span>
          )}
        </div>

        {matches.length > 0 && (
          <div
            className="absolute left-0 right-0 top-full z-20 mt-2 overflow-hidden rounded-lg border"
            style={{
              borderColor: "rgba(245,242,236,0.12)",
              background: "rgba(8,10,12,0.95)",
              backdropFilter: "blur(12px)",
            }}
          >
            {matches.map((panel, i) => (
              <button
                key={panel.href}
                onMouseDown={(e) => e.preventDefault()}
                onMouseEnter={() => setHighlightedIndex(i)}
                onClick={() => router.push(panel.href)}
                className="flex w-full items-center gap-3 px-5 py-3.5 text-left transition-colors"
                style={{
                  background:
                    i === highlightedIndex
                      ? "rgba(125,196,232,0.08)"
                      : "transparent",
                }}
              >
                <span
                  className={i === highlightedIndex ? "text-[#7dc4e8]" : "text-[#6b7470]"}
                >
                  {panel.icon}
                </span>
                <span
                  className="text-base text-[#f5f2ec]"
                  style={{ fontFamily: "var(--font-fraunces)" }}
                >
                  {highlightMatch(panel.title, query)}
                </span>
                <span
                  className="ml-auto text-xs text-[#6b7470]"
                  style={{ fontFamily: "var(--font-jetbrains-mono)" }}
                >
                  {panel.href}
                </span>
              </button>
            ))}

            <div
              className="flex items-center gap-3 border-t px-5 py-3 text-xs text-[#575d5b]"
              style={{
                borderColor: "rgba(245,242,236,0.08)",
                fontFamily: "var(--font-jetbrains-mono)",
              }}
            >
              <span>↑↓ navigate</span>
              <span>↵ select</span>
              <span>esc close</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
