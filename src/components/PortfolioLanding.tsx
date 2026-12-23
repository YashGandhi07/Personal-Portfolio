"use client";

import { useEffect, useRef, useState } from "react";
import { RESUME_PATH, bio, education } from "@/lib/portfolio-content";
import { EXPLORER_FILES, EXPLORER_ORDER, type FileKey } from "@/lib/ide-files";
import { FileBadge, mono, renderTypedLines, useTypewriter } from "./ide/shared";
import { NeuralNetBackground, HudCorners } from "./hud-effects";

type ChatMessage = { role: "user" | "assistant"; content: string; demo?: boolean };

const DEMO_QUESTION = "tell me more about Yash";
const DEMO_ANSWER = `${bio}\n\nHe's working toward an ${education.degree} at ${education.school} (${education.expected}).`;

function ChatPanel() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [demoTyping, setDemoTyping] = useState(false);
  const [demoAnswering, setDemoAnswering] = useState(false);
  const [replayKey, setReplayKey] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setMessages([]);
    setInput("");

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setMessages([
        { role: "user", content: DEMO_QUESTION, demo: true },
        { role: "assistant", content: DEMO_ANSWER, demo: true },
      ]);
      return;
    }

    let qTimer: ReturnType<typeof setInterval>;
    let aTimer: ReturnType<typeof setInterval>;
    let sendTimer: ReturnType<typeof setTimeout>;
    let pauseTimer: ReturnType<typeof setTimeout>;
    let startTimer: ReturnType<typeof setTimeout>;

    startTimer = setTimeout(() => {
      setDemoTyping(true);
      let qi = 0;
      qTimer = setInterval(() => {
        qi++;
        setInput(DEMO_QUESTION.slice(0, qi));
        if (qi >= DEMO_QUESTION.length) {
          clearInterval(qTimer);
          sendTimer = setTimeout(() => {
            setDemoTyping(false);
            setInput("");
            setMessages([{ role: "user", content: DEMO_QUESTION, demo: true }]);

            pauseTimer = setTimeout(() => {
              setDemoAnswering(true);
              setMessages((cur) => [...cur, { role: "assistant", content: "", demo: true }]);
              let ai = 0;
              aTimer = setInterval(() => {
                ai++;
                const sliced = DEMO_ANSWER.slice(0, ai);
                setMessages((cur) => {
                  const copy = [...cur];
                  copy[copy.length - 1] = { role: "assistant", content: sliced, demo: true };
                  return copy;
                });
                if (ai >= DEMO_ANSWER.length) {
                  clearInterval(aTimer);
                  setDemoAnswering(false);
                }
              }, 32);
            }, 700);
          }, 700);
        }
      }, 75);
    }, 1400);

    return () => {
      clearTimeout(startTimer);
      clearInterval(qTimer);
      clearInterval(aTimer);
      clearTimeout(sendTimer);
      clearTimeout(pauseTimer);
      setDemoTyping(false);
      setDemoAnswering(false);
    };
  }, [replayKey]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const history = messages.filter((m) => !m.demo);
    const next: ChatMessage[] = [...history, { role: "user", content: trimmed }];
    setMessages((cur) => [...cur, { role: "user", content: trimmed }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });

      if (!res.ok || !res.body) {
        const errText = await res.text().catch(() => "");
        setMessages((cur) => [
          ...cur,
          { role: "assistant", content: errText || "Something went wrong. Try again in a bit." },
        ]);
        return;
      }

      setMessages((cur) => [...cur, { role: "assistant", content: "" }]);

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";

      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        const current = acc;
        setMessages((cur) => {
          const copy = [...cur];
          copy[copy.length - 1] = { role: "assistant", content: current };
          return copy;
        });
      }
    } catch {
      setMessages((cur) => [...cur, { role: "assistant", content: "Connection error — try again." }]);
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send(input);
    }
  }

  function clearChat() {
    setMessages([]);
    setInput("");
    setReplayKey((k) => k + 1);
  }

  return (
    <div className="flex h-[16rem] w-full shrink-0 flex-col lg:h-auto lg:w-[15rem] lg:border-r" style={{ borderBottomWidth: 1, borderColor: "rgba(255,255,255,0.09)" }}>
      <div className="px-3 pt-3" style={{ borderBottom: "1px solid rgba(255,255,255,0.09)" }}>
        <div
          className="mb-3 flex items-center justify-between rounded-lg border px-3 py-2"
          style={{ borderColor: "rgba(245,242,236,0.14)", background: "rgba(255,255,255,0.02)" }}
        >
          <span
            className="text-[13px] text-[#a8b0ac]"
            style={{ fontFamily: mono }}
          >
            Chat
          </span>
          <button
            type="button"
            onClick={clearChat}
            aria-label="Reset chat"
            className="flex h-5 w-5 items-center justify-center rounded text-[#6b7470] transition-colors hover:bg-white/5 hover:text-[#f5f2ec]"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      <div ref={scrollRef} className="thin-scrollbar min-h-0 flex-1 space-y-4 overflow-y-auto px-4 py-4 text-[13px] leading-relaxed">
        {messages.map((m, i, arr) => (
          <div key={i}>
            <div
              className="mb-1 text-[10px] uppercase tracking-[0.14em]"
              style={{ fontFamily: mono, color: m.role === "user" ? "#7dc4e8" : "#7fd8ae" }}
            >
              {m.role === "user" ? "you" : "ai"}
            </div>
            {m.role === "user" ? (
              <p
                className="inline-block rounded-lg px-3 py-2 text-[#f5f2ec]"
                style={{ background: "rgba(125,196,232,0.08)" }}
              >
                {m.content}
              </p>
            ) : (
              <p className="whitespace-pre-line text-[#a8b0ac]">
                {m.content}
                {((loading || (m.demo && demoAnswering)) && i === arr.length - 1) && (
                  <span className="cursor-blink text-[#7fd8ae]">_</span>
                )}
              </p>
            )}
          </div>
        ))}

        {loading && messages[messages.length - 1]?.role !== "assistant" && (
          <div className="text-[#6b7470]">
            <span className="text-[#7fd8ae]" style={{ fontFamily: mono }}>
              ai
            </span>
            <span className="cursor-blink ml-1">_</span>
          </div>
        )}

      </div>

      <div className="p-3" style={{ borderTop: "1px solid rgba(255,255,255,0.09)" }}>
        <div
          className="flex items-end gap-2 rounded-lg border px-3 py-2"
          style={{ borderColor: "rgba(245,242,236,0.14)", background: "rgba(255,255,255,0.02)" }}
        >
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Message..."
            rows={1}
            disabled={loading || demoTyping}
            className="max-h-24 min-w-0 flex-1 resize-none bg-transparent text-[13px] text-[#f5f2ec] outline-none placeholder:text-[#575d5b] disabled:opacity-50"
          />
          <button
            type="button"
            onClick={() => send(input)}
            disabled={loading || demoTyping || !input.trim()}
            aria-label="Send message"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#f5f2ec] text-black transition-opacity disabled:opacity-30"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
              <path d="M12 19V5M12 5L5 12M12 5l7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
        <div
          className="mt-2 flex items-center gap-3 px-1 text-[10px] uppercase tracking-[0.12em] text-[#575d5b]"
          style={{ fontFamily: mono }}
        >
          <span>Agent</span>
          <span>·</span>
          <span>Auto</span>
        </div>
      </div>
    </div>
  );
}

function SidebarButton({
  fileKey,
  active,
  onClick,
}: {
  fileKey: keyof typeof EXPLORER_FILES;
  active: boolean;
  onClick: () => void;
}) {
  const file = EXPLORER_FILES[fileKey];
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center gap-2 rounded px-2 py-1 text-left text-[11px] transition-colors"
      style={{
        fontFamily: mono,
        background: active ? "rgba(125,196,232,0.12)" : "transparent",
        borderLeft: active ? "2px solid #7dc4e8" : "2px solid transparent",
        color: active ? "#f5f2ec" : "#a8b0ac",
      }}
    >
      <FileBadge label={file.badge} color={file.color} />
      {file.name}
    </button>
  );
}

function ExplorerPanel({
  active,
  setActive,
}: {
  active: FileKey;
  setActive: (key: FileKey) => void;
}) {
  const file = EXPLORER_FILES[active];
  const revealed = useTypewriter(file.total, active);
  const lines = renderTypedLines(file.lines, revealed);

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex min-h-0 flex-1">
        <div
          className="thin-scrollbar hidden w-[11rem] shrink-0 overflow-y-auto py-4 pl-4 pr-3 sm:block"
          style={{ borderRight: "1px solid rgba(255,255,255,0.09)" }}
        >
          <p className="px-2 text-[10px] uppercase tracking-[0.2em] text-[#6b7470]" style={{ fontFamily: mono }}>
            Explorer
          </p>

          <div className="mt-4 space-y-1">
            <p className="px-2 text-[11px] uppercase tracking-[0.14em] text-[#a8b0ac]" style={{ fontFamily: mono }}>
              ▾ Portfolio
            </p>
            <SidebarButton fileKey="readme" active={active === "readme"} onClick={() => setActive("readme")} />
          </div>

          <div className="mt-4 space-y-1">
            <p className="px-2 text-[11px] uppercase tracking-[0.14em] text-[#a8b0ac]" style={{ fontFamily: mono }}>
              ▾ Profile
            </p>
            {EXPLORER_ORDER.filter((key) => key !== "readme" && key !== "projects" && key !== "experience").map((key) => (
              <SidebarButton key={key} fileKey={key} active={active === key} onClick={() => setActive(key)} />
            ))}
          </div>
        </div>

        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          <div className="flex items-center gap-2 px-4 py-3" style={{ borderBottom: "1px solid rgba(255,255,255,0.09)" }}>
            <FileBadge label={file.badge} color={file.color} />
            <span className="text-[13px] text-[#f5f2ec]" style={{ fontFamily: mono }}>
              {file.name}
            </span>
          </div>

          <div className="thin-scrollbar min-h-0 flex-1 overflow-auto px-4 py-4 text-[13px] leading-[1.8] sm:text-[15px]" style={{ fontFamily: mono }}>
            {lines.map((line) => (
              <div key={line.num} className="flex gap-4">
                <span className="w-6 shrink-0 select-none text-right text-[#a8b0ac]/70">{line.num}</span>
                <pre className="m-0 whitespace-pre-wrap font-[inherit]">{line.node}</pre>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PortfolioLanding() {
  const [active, setActive] = useState<FileKey>("readme");

  return (
    <div
      className="relative flex min-h-screen flex-col text-[#f5f2ec]"
      style={{ fontFamily: "var(--font-display), Inter, system-ui, sans-serif" }}
    >
      <style>{`
        @keyframes rise-in {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .rise-in { animation: rise-in 0.7s cubic-bezier(0.16, 1, 0.3, 1) both; }
      `}</style>

      <NeuralNetBackground />

      <a
        href="/"
        className="absolute left-6 top-6 z-20 inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 text-sm font-semibold text-black transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-neutral-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:left-8 sm:top-8"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
          <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Back
      </a>

      <a
        href={RESUME_PATH}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute right-6 top-6 z-20 inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 text-sm font-semibold text-black transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-neutral-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:right-8 sm:top-8"
      >
        View Resume
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
          <path d="M7 17L17 7M17 7H8M17 7V16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>

      <main className="mx-auto flex w-full max-w-[100rem] flex-1 items-center px-6 py-10 sm:px-10 lg:px-16">
        <section className="flex w-full flex-col gap-14 lg:flex-row lg:items-center lg:gap-16">
          <div className="rise-in shrink-0">
            <h1 className="whitespace-nowrap text-5xl font-bold leading-[1.05] tracking-[-0.04em] text-[#f5f2ec] sm:text-6xl">
              Yash Gandhi
            </h1>

            <p className="mt-6 text-lg uppercase tracking-wide text-[#f5f2ec] sm:text-xl" style={{ fontFamily: mono }}>
              Software Engineer
            </p>
            <p className="mt-3 text-sm tracking-[0.1em] text-[#6b7470]" style={{ fontFamily: mono }}>
              <span className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-[#7fd8ae] align-middle" />
              <span className="align-middle">system.ready()</span>
              <span className="cursor-blink align-middle">_</span>
            </p>

            <p className="mt-8 max-w-xl whitespace-pre-line text-lg leading-relaxed text-[#a8b0ac] sm:text-xl">{bio}</p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="/about"
                className="inline-block rounded-full bg-white px-8 py-3.5 text-base font-medium text-black transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-neutral-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                View Page
              </a>
              <a
                href="/connect?from=home"
                className="inline-block rounded-full bg-white px-8 py-3.5 text-base font-medium text-black transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-neutral-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Get in touch
              </a>
            </div>
          </div>

          <div className="rise-in flex min-w-0 flex-1 justify-center lg:justify-start" style={{ animationDelay: "0.12s" }}>
            <div className="group relative w-full max-w-[64rem]" style={{ perspective: "1600px" }}>
              <HudCorners />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-10 -z-10 rounded-[2rem] opacity-60 blur-3xl transition-opacity duration-500 ease-out group-hover:opacity-90"
                style={{
                  background:
                    "radial-gradient(ellipse at 28% 18%, rgba(127,216,174,0.26) 0%, rgba(125,196,232,0.16) 45%, transparent 75%)",
                }}
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 opacity-50 transition-all duration-500 ease-out [transform:rotateX(11deg)_rotateY(-19deg)_translateZ(-48px)_translate(16px,22px)] group-hover:opacity-0 group-hover:[transform:rotateX(11deg)_rotateY(-19deg)_translateZ(-48px)_translate(30px,36px)]"
                style={{ background: "#0b0b0b", border: "1px solid rgba(255,255,255,0.06)" }}
              />

              <div
                className="flex h-[56vh] w-full flex-col overflow-hidden rounded-xl"
                style={{
                  background: "#0b0b0b",
                  border: "1px solid rgba(255,255,255,0.09)",
                  boxShadow: "0 1px 0 rgba(255,255,255,0.06) inset, 22px 28px 56px rgba(0,0,0,0.55), 54px 64px 110px rgba(0,0,0,0.35)",
                }}
              >
              <div className="relative flex items-center justify-between gap-2 px-4 py-3.5" style={{ borderBottom: "1px solid rgba(255,255,255,0.09)" }}>
                <div aria-hidden="true" className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                  <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                  <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                </div>
                <span
                  className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 text-[12px] text-[#6b7470] sm:block"
                  style={{ fontFamily: mono }}
                >
                  portfolio — {EXPLORER_FILES[active].name}
                </span>
                <span
                  aria-hidden="true"
                  className="inline-flex shrink-0 items-center gap-1 rounded-full border px-3 py-1 text-[11px] font-medium text-[#7dc4e8]"
                  style={{ borderColor: "rgba(125,196,232,0.4)", fontFamily: mono }}
                >
                  Agents
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                    <path d="M7 17L17 7M17 7H8M17 7V16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>

              <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
                <ChatPanel />
                <ExplorerPanel active={active} setActive={setActive} />
              </div>

              <div
                className="flex items-center justify-between px-4 py-2 text-[11px]"
                style={{
                  fontFamily: mono,
                  borderTop: "1px solid rgba(255,255,255,0.09)",
                  background: "rgba(255,255,255,0.03)",
                  color: "#8a938f",
                }}
              >
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <span className="text-[#7fd8ae]">●</span> main
                  </span>
                  <span>✕ 0</span>
                  <span>△ 0</span>
                </div>
                <div className="hidden items-center gap-3 sm:flex">
                  <span>{EXPLORER_FILES[active].lang}</span>
                  <span>UTF-8</span>
                  <span>{EXPLORER_FILES[active].name}</span>
                </div>
              </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
