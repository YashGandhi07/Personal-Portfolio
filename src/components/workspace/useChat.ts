"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { bio, education } from "@/lib/portfolio-content";
import { answerLocally } from "./local-answers";

export type ChatMessage = {
  id: number;
  role: "user" | "assistant";
  content: string;
  /** Scripted intro or local answer: shown, but never sent to the API as history. */
  local?: boolean;
  offline?: boolean;
};

const DEMO_QUESTION = "tell me more about Yash";
const DEMO_ANSWER = `${bio}\n\nHe's working toward an ${education.degree} at ${education.school} (${education.expected}).`;

let nextId = 0;
const message = (m: Omit<ChatMessage, "id">): ChatMessage => ({ id: ++nextId, ...m });

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [session, setSession] = useState(0);
  const messagesRef = useRef<ChatMessage[]>([]);
  const finishIntro = useRef<() => void>(() => {});
  const abort = useRef<AbortController | null>(null);

  const update = useCallback((fn: (cur: ChatMessage[]) => ChatMessage[]) => {
    messagesRef.current = fn(messagesRef.current);
    setMessages(messagesRef.current);
  }, []);

  // Scripted intro. It never blocks the input: sending a message completes it instantly.
  useEffect(() => {
    const question = message({ role: "user", content: DEMO_QUESTION, local: true });
    const answer = message({ role: "assistant", content: DEMO_ANSWER, local: true });
    let timer: ReturnType<typeof setTimeout> | undefined;
    let done = false;

    const finish = () => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      update(() => [question, answer]);
    };
    finishIntro.current = finish;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }

    let shown = 0;
    const type = () => {
      shown += 3;
      if (shown >= DEMO_ANSWER.length) return finish();
      update(() => [question, { ...answer, content: DEMO_ANSWER.slice(0, shown) }]);
      timer = setTimeout(type, 28);
    };
    timer = setTimeout(() => {
      update(() => [question]);
      timer = setTimeout(type, 600);
    }, 700);

    return () => {
      done = true;
      clearTimeout(timer);
    };
  }, [session, update]);

  useEffect(() => () => abort.current?.abort(), []);

  const send = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || abort.current) return false;
      finishIntro.current();

      const controller = new AbortController();
      abort.current = controller;
      const reply = message({ role: "assistant", content: "" });
      update((cur) => [...cur, message({ role: "user", content: trimmed })]);
      const history = messagesRef.current
        .filter((m) => !m.local && m.content)
        .map(({ role, content }) => ({ role, content }));
      update((cur) => [...cur, reply]);
      setLoading(true);

      const patch = (change: Partial<ChatMessage>) => {
        if (controller.signal.aborted) return;
        update((cur) => cur.map((m) => (m.id === reply.id ? { ...m, ...change } : m)));
      };
      const answerOffline = () =>
        patch({ content: answerLocally(trimmed), local: true, offline: true });

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: history }),
          signal: controller.signal,
        });

        if (res.status === 429) {
          patch({ content: await res.text(), local: true });
        } else if (!res.ok || !res.body) {
          answerOffline();
        } else {
          const reader = res.body.getReader();
          const decoder = new TextDecoder();
          let acc = "";
          for (;;) {
            const { done, value } = await reader.read();
            if (done) break;
            acc += decoder.decode(value, { stream: true });
            patch({ content: acc });
          }
          if (!acc.trim()) answerOffline();
        }
      } catch {
        answerOffline();
      } finally {
        if (abort.current === controller) {
          abort.current = null;
          setLoading(false);
        }
      }
      return true;
    },
    [update]
  );

  const reset = useCallback(() => {
    abort.current?.abort();
    abort.current = null;
    setLoading(false);
    update(() => []);
    setSession((s) => s + 1);
  }, [update]);

  return { messages, loading, send, reset };
}

export type Chat = ReturnType<typeof useChat>;
