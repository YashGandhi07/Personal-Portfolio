"use client";

import { useEffect, useRef, useState } from "react";
import { Eraser } from "lucide-react";
import type { Segment } from "@/lib/ide-files";
import Segments from "./Segments";
import { complete } from "./terminal-commands";

export type TerminalEntry = { id: number; command?: string; output: Segment[][] };

function Prompt() {
  return (
    <span aria-hidden="true" className="shrink-0 select-none">
      <span className="text-[#7fd8ae]">yash</span>
      <span className="text-[#7d8783]">:~$</span>
    </span>
  );
}

export default function TerminalPane({
  entries,
  history,
  onRun,
  onClear,
}: {
  entries: TerminalEntry[];
  history: string[];
  onRun: (command: string) => void;
  onClear: () => void;
}) {
  const [input, setInput] = useState("");
  const [cursor, setCursor] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [entries]);

  function recall(step: -1 | 1) {
    if (history.length === 0) return;
    const next = (cursor ?? history.length) + step;
    if (next >= history.length) {
      setCursor(null);
      setInput("");
      return;
    }
    const index = Math.max(0, next);
    setCursor(index);
    setInput(history[index]);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      recall(e.key === "ArrowUp" ? -1 : 1);
    } else if (e.key === "Tab" && !e.shiftKey && input) {
      // Only trap Tab when it completes something, so keyboard users can still leave.
      const next = complete(input);
      if (next !== input) {
        e.preventDefault();
        setInput(next);
      }
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      onClear();
    }
  }

  return (
    <>
      <div className="ws-pane-head">
        <span>terminal</span>
        <button type="button" onClick={onClear} aria-label="Clear terminal" title="Clear terminal" className="ws-icon-btn">
          <Eraser size={13} />
        </button>
      </div>
      <div
        ref={scrollRef}
        onClick={() => {
          if (!window.getSelection()?.toString()) inputRef.current?.focus({ preventScroll: true });
        }}
        className="thin-scrollbar ws-mono min-h-0 flex-1 cursor-text overflow-y-auto px-4 py-3 text-[12.5px] leading-[1.7]"
      >
        <div role="log" aria-label="Terminal output">
          {entries.map((entry) => (
            <div key={entry.id} className="ws-pop">
              {entry.command !== undefined ? (
                <div className="flex gap-2">
                  <Prompt />
                  <span className="min-w-0 break-words">{entry.command}</span>
                </div>
              ) : null}
              {entry.output.map((line, i) => (
                <div key={i} className="min-h-[1.7em] whitespace-pre-wrap break-words">
                  <Segments segments={line} />
                </div>
              ))}
            </div>
          ))}
        </div>
        <form
          className="flex items-center gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            onRun(input);
            setInput("");
            setCursor(null);
          }}
        >
          <Prompt />
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            aria-label="Terminal command"
            autoCapitalize="none"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="go"
            className="ws-input min-w-0 flex-1"
          />
        </form>
      </div>
    </>
  );
}
