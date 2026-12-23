"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Search } from "lucide-react";

export type PaletteItem = { id: string; label: string; hint: string; run: () => void };

export default function CommandPalette({ items, onClose }: { items: PaletteItem[]; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const hits = items.filter((item) => {
    const haystack = `${item.label} ${item.hint}`.toLowerCase();
    return words.every((w) => haystack.includes(w));
  });

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    inputRef.current?.focus();
    return () => previous?.focus?.({ preventScroll: true });
  }, []);

  useEffect(() => {
    listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
  }, [index]);

  function choose(item: PaletteItem | undefined) {
    if (!item) return;
    onClose();
    item.run();
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") onClose();
    else if (e.key === "ArrowDown") setIndex((i) => (hits.length ? (i + 1) % hits.length : 0));
    else if (e.key === "ArrowUp") setIndex((i) => (hits.length ? (i - 1 + hits.length) % hits.length : 0));
    else if (e.key === "Enter") choose(hits[index]);
    else if (e.key !== "Tab") return;
    e.preventDefault();
  }

  // Portalled so animated ancestors can't become its containing block.
  return createPortal(
    <div className="ws-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-label="Command palette" className="ws-palette" onKeyDown={onKeyDown}>
        <div className="flex items-center gap-3 border-b border-white/10 px-4">
          <Search size={15} className="shrink-0 text-[#7d8783]" />
          <input
            ref={inputRef}
            role="combobox"
            aria-expanded="true"
            aria-controls="ws-palette-list"
            aria-activedescendant={hits[index] ? `ws-item-${hits[index].id}` : undefined}
            aria-label="Search files, pages and actions"
            placeholder="Search files, pages, actions"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIndex(0);
            }}
            className="ws-input ws-mono w-full py-3.5"
          />
        </div>
        <div ref={listRef} id="ws-palette-list" role="listbox" aria-label="Results" className="thin-scrollbar max-h-[50dvh] overflow-y-auto p-1.5">
          {hits.map((item, i) => (
            <div
              key={item.id}
              id={`ws-item-${item.id}`}
              role="option"
              aria-selected={i === index}
              onMouseMove={() => setIndex(i)}
              onClick={() => choose(item)}
              className="ws-option"
            >
              <span>{item.label}</span>
              <span className="text-[11px] text-[#7d8783]">{item.hint}</span>
            </div>
          ))}
          {hits.length === 0 ? <p className="ws-mono px-3 py-4 text-[13px] text-[#7d8783]">No matches.</p> : null}
        </div>
      </div>
    </div>,
    document.body
  );
}
