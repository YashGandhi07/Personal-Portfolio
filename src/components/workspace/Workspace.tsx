"use client";

import "./workspace.css";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { FileCode2, FolderTree, GitBranch, MessageSquare, Search, SquareTerminal } from "lucide-react";
import { EXPLORER_FILES, EXPLORER_ORDER, dim, findFile, mint, seg, type FileKey } from "@/lib/ide-files";
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL, RESUME_PATH } from "@/lib/portfolio-content";
import ChatPane from "./ChatPane";
import CommandPalette, { type PaletteItem } from "./CommandPalette";
import EditorPane from "./EditorPane";
import Explorer from "./Explorer";
import TerminalPane, { type TerminalEntry } from "./TerminalPane";
import { runCommand } from "./terminal-commands";
import { useChat } from "./useChat";

type Pane = "files" | "editor" | "terminal" | "chat";

const PANES: { key: Pane; label: string; icon: typeof FolderTree }[] = [
  { key: "files", label: "Files", icon: FolderTree },
  { key: "editor", label: "Editor", icon: FileCode2 },
  { key: "terminal", label: "Terminal", icon: SquareTerminal },
  { key: "chat", label: "Chat", icon: MessageSquare },
];

const WELCOME: TerminalEntry = {
  id: 0,
  output: [[seg("Type ", dim), seg("help", mint), seg(" to see commands. Tab completes, ↑ recalls.", dim)]],
};

const TERM_MIN = 96;
const TERM_MAX = 420;
const clampTerm = (h: number) => Math.min(TERM_MAX, Math.max(TERM_MIN, h));

export default function Workspace() {
  const router = useRouter();
  const chat = useChat();
  const [tabs, setTabs] = useState<FileKey[]>(["readme"]);
  const [active, setActive] = useState<FileKey | null>("readme");
  const [pane, setPane] = useState<Pane>("editor");
  const [entries, setEntries] = useState<TerminalEntry[]>([WELCOME]);
  const [history, setHistory] = useState<string[]>([]);
  const [termOpen, setTermOpen] = useState(true);
  const [termHeight, setTermHeight] = useState(136);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const entryId = useRef(0);

  const show = useCallback((key: FileKey) => {
    setTabs((cur) => (cur.includes(key) ? cur : [...cur, key]));
    setActive(key);
    setPane("editor");
    window.history.replaceState(null, "", `#${EXPLORER_FILES[key].name}`);
  }, []);

  // Deep links: /browse#projects.md opens that file.
  useEffect(() => {
    const sync = () => {
      const key = findFile(decodeURIComponent(window.location.hash.slice(1)));
      if (key) show(key);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [show]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      } else if (e.ctrlKey && e.key === "`") {
        e.preventDefault();
        setTermOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function close(key: FileKey) {
    const index = tabs.indexOf(key);
    const next = tabs.filter((t) => t !== key);
    setTabs(next);
    if (key !== active) return;
    const neighbour = next[Math.min(index, next.length - 1)] ?? null;
    setActive(neighbour);
    window.history.replaceState(
      null,
      "",
      neighbour ? `#${EXPLORER_FILES[neighbour].name}` : window.location.pathname
    );
  }

  function run(raw: string) {
    const command = raw.trim();
    const nextHistory = command ? [...history, command] : history;
    setHistory(nextHistory);
    let cleared = false;
    const output = runCommand(command, {
      open: show,
      ask: (question) => {
        setPane("chat");
        void chat.send(question);
      },
      goto: (path) => router.push(path),
      clear: () => {
        cleared = true;
      },
      history: nextHistory,
    });
    entryId.current += 1;
    const entry = { id: entryId.current, command, output };
    setEntries((cur) => (cleared ? [] : [...cur, entry]));
  }

  function runContact() {
    setTermOpen(true);
    setPane("terminal");
    run("./contact.sh");
  }

  function startResize(e: React.PointerEvent<HTMLDivElement>) {
    e.preventDefault();
    const startY = e.clientY;
    const startHeight = termHeight;
    const move = (ev: PointerEvent) => setTermHeight(clampTerm(startHeight + startY - ev.clientY));
    const stop = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", stop);
      window.removeEventListener("pointercancel", stop);
      document.body.classList.remove("ws-resizing");
    };
    document.body.classList.add("ws-resizing");
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", stop);
    window.addEventListener("pointercancel", stop);
  }

  const paletteItems = useMemo<PaletteItem[]>(() => {
    const external = (url: string) => () => window.open(url, "_blank", "noopener,noreferrer");
    return [
      ...EXPLORER_ORDER.map((key) => ({
        id: `file-${key}`,
        label: EXPLORER_FILES[key].name,
        hint: "open file",
        run: () => show(key),
      })),
      ...[
        ["About me", "/about-me"],
        ["Experience", "/experience"],
        ["Projects", "/projects"],
        ["Skills", "/skills"],
        ["Connect", "/connect?from=home"],
      ].map(([label, path]) => ({
        id: `page-${label.replace(" ", "-")}`,
        label,
        hint: "go to page",
        run: () => router.push(path),
      })),
      {
        id: "terminal",
        label: "Toggle terminal",
        hint: "ctrl `",
        run: () => setTermOpen((o) => !o),
      },
      { id: "resume", label: "View resume", hint: "new tab", run: external(RESUME_PATH) },
      { id: "github", label: "GitHub", hint: "new tab", run: external(GITHUB_URL) },
      { id: "linkedin", label: "LinkedIn", hint: "new tab", run: external(LINKEDIN_URL) },
      {
        id: "email",
        label: "Send an email",
        hint: CONTACT_EMAIL,
        run: () => {
          window.location.href = `mailto:${CONTACT_EMAIL}`;
        },
      },
    ];
  }, [router, show]);

  const file = active ? EXPLORER_FILES[active] : null;

  return (
    <section
      aria-label="Portfolio workspace"
      className="ws"
      data-pane={pane}
      style={{ "--accent": file?.color ?? "#7fd8ae", "--term-h": `${termHeight}px` } as React.CSSProperties}
    >
      <div className="ws-titlebar">
        <span className="ws-mono flex min-w-0 items-center gap-2 text-[12px] text-[#a8b0ac]">
          <span aria-hidden="true" className="ws-pulse" />
          <span className="truncate">~/portfolio{file ? `/${file.name}` : ""}</span>
        </span>
        <button type="button" onClick={() => setPaletteOpen(true)} className="ws-search">
          <Search size={13} />
          <span className="hidden sm:inline">Search or jump to</span>
          <span className="sm:hidden">Search</span>
          <kbd className="hidden lg:inline">⌘K</kbd>
        </button>
      </div>

      <div className="ws-body">
        <div className="ws-pane ws-chat">
          <ChatPane chat={chat} />
        </div>
        <div className="ws-pane ws-files">
          <Explorer active={active} onOpen={show} />
        </div>
        <div className="ws-main">
          <div className="ws-pane ws-editor">
            <EditorPane tabs={tabs} active={active} onSelect={show} onClose={close} onRun={runContact} />
          </div>
          <div className="ws-pane ws-terminal" data-open={termOpen}>
            <div
              role="separator"
              aria-orientation="horizontal"
              aria-label="Resize terminal"
              aria-valuemin={TERM_MIN}
              aria-valuemax={TERM_MAX}
              aria-valuenow={termHeight}
              tabIndex={0}
              className="ws-resizer"
              onPointerDown={startResize}
              onKeyDown={(e) => {
                if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
                e.preventDefault();
                setTermHeight((h) => clampTerm(h + (e.key === "ArrowUp" ? 24 : -24)));
              }}
            />
            <TerminalPane entries={entries} history={history} onRun={run} onClear={() => setEntries([])} />
          </div>
        </div>
      </div>

      <div className="ws-status ws-mono">
        <span className="flex items-center gap-1.5">
          <GitBranch size={12} /> main
        </span>
        {file ? (
          <span>
            {file.lang}
            {file.lines.length ? ` · ${file.lines.length} lines` : ""}
          </span>
        ) : null}
        <button type="button" aria-pressed={termOpen} onClick={() => setTermOpen((o) => !o)} className="ml-auto flex items-center gap-1.5 hover:text-[#f5f2ec]">
          <SquareTerminal size={12} /> {termOpen ? "Hide" : "Show"} terminal
        </button>
      </div>

      <nav aria-label="Workspace panels" className="ws-dock">
        {PANES.map(({ key, label, icon: Icon }) => (
          <button key={key} type="button" onClick={() => setPane(key)} aria-current={pane === key ? "true" : undefined}>
            <Icon size={17} />
            {label}
          </button>
        ))}
      </nav>

      {paletteOpen ? <CommandPalette items={paletteItems} onClose={() => setPaletteOpen(false)} /> : null}
    </section>
  );
}
