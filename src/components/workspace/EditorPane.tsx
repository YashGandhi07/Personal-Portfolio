"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Download, Play, X } from "lucide-react";
import { EXPLORER_FILES, type FileKey } from "@/lib/ide-files";
import { RESUME_PATH } from "@/lib/portfolio-content";
import { FileBadge } from "@/components/ide/shared";
import Segments from "./Segments";

function ResumeView() {
  // Phones can't render inline PDFs reliably, so only embed on wide screens.
  const [embed, setEmbed] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const sync = () => setEmbed(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  if (embed)
    return <iframe src={`${RESUME_PATH}#navpanes=0&view=FitH`} title="Yash Gandhi resume" className="h-full w-full border-0 bg-[#1b1f1e]" />;

  return (
    <div className="flex h-full flex-col items-center justify-center gap-5 p-6 text-center">
      <FileBadge label="PDF" color={EXPLORER_FILES.resume.color} />
      <p className="ws-mono text-sm text-[#a8b0ac]">resume.pdf</p>
      <div className="flex flex-wrap justify-center gap-3">
        <a href={RESUME_PATH} target="_blank" rel="noopener noreferrer" className="ws-action">
          <ArrowUpRight size={14} /> Open
        </a>
        <a href={RESUME_PATH} download="Yash_Gandhi_Resume.pdf" className="ws-action">
          <Download size={14} /> Download
        </a>
      </div>
    </div>
  );
}

export default function EditorPane({
  tabs,
  active,
  onSelect,
  onClose,
  onRun,
}: {
  tabs: FileKey[];
  active: FileKey | null;
  onSelect: (key: FileKey) => void;
  onClose: (key: FileKey) => void;
  onRun: () => void;
}) {
  const file = active ? EXPLORER_FILES[active] : null;
  const tablistRef = useRef<HTMLDivElement>(null);

  // Keep the active tab visible. Scrolls the strip only, never the page.
  useEffect(() => {
    const strip = tablistRef.current;
    const tab = strip?.querySelector<HTMLElement>('[data-active="true"]');
    if (!strip || !tab) return;
    const s = strip.getBoundingClientRect();
    const t = tab.getBoundingClientRect();
    if (t.left < s.left) strip.scrollLeft -= s.left - t.left;
    else if (t.right > s.right) strip.scrollLeft += t.right - s.right;
  }, [active, tabs]);

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="ws-tabs">
        <div ref={tablistRef} className="ws-tablist">
          {tabs.map((key) => {
            const tab = EXPLORER_FILES[key];
            return (
              <div key={key} className="ws-tab" data-active={key === active} style={{ "--file": tab.color } as React.CSSProperties}>
                <button type="button" onClick={() => onSelect(key)} aria-current={key === active ? "true" : undefined} className="flex items-center gap-2 py-2.5 pl-3">
                  <FileBadge label={tab.badge} color={tab.color} />
                  {tab.name}
                </button>
                <button type="button" onClick={() => onClose(key)} aria-label={`Close ${tab.name}`} className="ws-icon-btn mr-1.5">
                  <X size={12} />
                </button>
              </div>
            );
          })}
        </div>
        {file ? (
          <div className="flex shrink-0 items-center gap-1.5 px-2">
            {active === "contact" ? (
              <button type="button" onClick={onRun} className="ws-action">
                <Play size={12} /> Run
              </button>
            ) : null}
            <a
              href={file.route}
              {...(active === "resume" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="ws-action"
              aria-label={active === "resume" ? "Open resume in a new tab" : `Open the full ${file.name} page`}
            >
              <span className="hidden sm:inline">{active === "resume" ? "New tab" : "Full page"}</span>
              <ArrowUpRight size={13} />
            </a>
          </div>
        ) : null}
      </div>

      {file && active === "resume" ? (
        <div className="min-h-0 flex-1">
          <ResumeView />
        </div>
      ) : file ? (
        <div
          key={active}
          tabIndex={0}
          role="region"
          aria-label={file.name}
          className="thin-scrollbar ws-mono ws-code min-h-0 flex-1 overflow-y-auto py-4 pr-4"
        >
          {file.lines.map((line) => (
            <div key={line.num} className="ws-line" style={{ "--i": Math.min(line.num, 30) } as React.CSSProperties}>
              <span aria-hidden="true" className="ws-gutter">
                {line.num}
              </span>
              <span className="min-w-0 whitespace-pre-wrap break-words">
                <Segments segments={line.segments} />
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div className="ws-mono flex flex-1 flex-col items-center justify-center gap-2 p-6 text-center text-[13px] text-[#7d8783]">
          <p>No file open.</p>
          <p>Pick one from the explorer.</p>
        </div>
      )}
    </div>
  );
}
