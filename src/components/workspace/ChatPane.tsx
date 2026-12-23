"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, RotateCcw } from "lucide-react";
import type { Chat } from "./useChat";

const SUGGESTIONS = ["What has Yash built?", "Where has Yash worked?", "How do I get in touch?"];

export default function ChatPane({ chat }: { chat: Chat }) {
  const { messages, loading, send, reset } = chat;
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages]);

  function submit(text: string) {
    if (!text.trim() || loading) return;
    setInput("");
    void send(text);
  }

  const asked = messages.some((m) => m.role === "user" && !m.local);

  return (
    <>
      <div className="ws-pane-head">
        <span>assistant</span>
        <button type="button" onClick={reset} aria-label="Reset chat" title="Reset chat" className="ws-icon-btn">
          <RotateCcw size={13} />
        </button>
      </div>

      <div
        ref={scrollRef}
        role="log"
        aria-label="Chat messages"
        className="thin-scrollbar min-h-0 flex-1 space-y-4 overflow-y-auto px-4 py-4 text-[13px] leading-relaxed"
      >
        {messages.map((m, i) =>
          m.role === "user" ? (
            <p key={m.id} className="ws-pop ws-bubble">
              {m.content}
            </p>
          ) : (
            <div key={m.id} className="ws-pop">
              <p className="whitespace-pre-line break-words text-[#b9c1bd]">
                {m.content}
                {loading && i === messages.length - 1 ? <span className="cursor-blink text-[#7fd8ae]">▍</span> : null}
              </p>
              {m.offline ? (
                <p className="ws-mono mt-1.5 text-[10px] text-[#7d8783]">
                  live AI is unavailable, answered from site files
                </p>
              ) : null}
            </div>
          )
        )}
      </div>

      <div className="p-3">
        {!asked ? (
          <div className="mb-2.5 flex flex-wrap gap-1.5">
            {SUGGESTIONS.map((s) => (
              <button key={s} type="button" onClick={() => submit(s)} className="ws-chip">
                {s}
              </button>
            ))}
          </div>
        ) : null}
        <form
          className="ws-composer"
          onSubmit={(e) => {
            e.preventDefault();
            submit(input);
          }}
        >
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                submit(input);
              }
            }}
            aria-label="Message the assistant"
            placeholder="Ask about Yash..."
            rows={2}
            maxLength={800}
            className="ws-input min-w-0 flex-1 resize-none"
          />
          <button type="submit" disabled={loading || !input.trim()} aria-label="Send message" className="ws-send">
            <ArrowUp size={15} strokeWidth={2.5} />
          </button>
        </form>
      </div>
    </>
  );
}
