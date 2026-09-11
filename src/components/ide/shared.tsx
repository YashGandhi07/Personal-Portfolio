import type { ReactNode } from "react";
import type { SourceLine } from "@/lib/ide-files";

export const mono =
  "var(--font-jetbrains-mono), ui-monospace, 'Courier New', monospace";

export function FileBadge({ label, color }: { label: string; color: string }) {
  return (
    <span
      className="inline-flex h-4 w-7 shrink-0 items-center justify-center rounded text-[9px] font-bold"
      style={{ background: `${color}22`, color }}
    >
      {label}
    </span>
  );
}

export function renderTypedLines(lines: SourceLine[], revealed: number) {
  let consumed = 0;
  return lines.map((line) => {
    const lineStart = consumed;
    const segs = line.segments.map((seg, i) => {
      const start = consumed;
      const visibleLen = Math.max(0, Math.min(seg.text.length, revealed - start));
      consumed += seg.text.length;
      return (
        <span key={i} className={seg.className}>
          {seg.text.slice(0, visibleLen)}
        </span>
      );
    });
    const lineEnd = consumed;
    const isFrontier = revealed >= lineStart && revealed < lineEnd;
    return {
      num: line.num,
      node: (
        <>
          {segs}
          {isFrontier ? (
            <span className="animate-pulse text-[#7fd8ae]">▍</span>
          ) : null}
        </>
      ) as ReactNode,
    };
  });
}

export function useTypewriter(total: number, resetKey: string) {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  void resetKey;
  return total;
}
