"use client";

import Link from "next/link";
import { EXPLORER_FILES, EXPLORER_ORDER, type FileKey } from "@/lib/ide-files";
import { FileBadge, mono, renderTypedLines, useTypewriter } from "./shared";

function SidebarFile({
  fileKey,
  active,
}: {
  fileKey: FileKey;
  active: boolean;
}) {
  const file = EXPLORER_FILES[fileKey];
  return (
    <Link
      href={file.route}
      className="flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-[12px] transition-colors"
      style={{
        fontFamily: mono,
        background: active ? "rgba(125,196,232,0.12)" : "transparent",
        borderLeft: active ? "2px solid #7dc4e8" : "2px solid transparent",
        color: active ? "#f5f2ec" : "#a8b0ac",
      }}
    >
      <FileBadge label={file.badge} color={file.color} />
      {file.name}
    </Link>
  );
}

export default function IdeFullPage({ active }: { active: FileKey }) {
  const file = EXPLORER_FILES[active];
  const revealed = useTypewriter(file.total, active);
  const lines = renderTypedLines(file.lines, revealed);

  return (
    <div
      className="w-full overflow-hidden"
      style={{
        background: "#0b0b0b",
        border: "1px solid rgba(255,255,255,0.09)",
        boxShadow: "0 30px 80px rgba(0,0,0,0.5)",
      }}
    >
      <div
        className="relative flex items-center gap-2 px-4 py-3.5"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.09)" }}
      >
        <div aria-hidden="true" className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        </div>
        <span
          className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 text-[12px] text-[#6b7470] sm:block"
          style={{ fontFamily: mono }}
        >
          portfolio — {file.name}
        </span>
      </div>

      <div className="flex">
        <div
          className="hidden w-[14rem] shrink-0 py-4 pl-4 pr-3 md:block"
          style={{ borderRight: "1px solid rgba(255,255,255,0.09)" }}
        >
          <p
            className="px-2 text-[10px] uppercase tracking-[0.2em] text-[#6b7470]"
            style={{ fontFamily: mono }}
          >
            Explorer
          </p>

          <div className="mt-4 space-y-1">
            <p
              className="px-2 text-[11px] uppercase tracking-[0.14em] text-[#a8b0ac]"
              style={{ fontFamily: mono }}
            >
              ▾ Portfolio
            </p>
            <SidebarFile fileKey="readme" active={active === "readme"} />
          </div>

          <div className="mt-4 space-y-1">
            <p
              className="px-2 text-[11px] uppercase tracking-[0.14em] text-[#a8b0ac]"
              style={{ fontFamily: mono }}
            >
              ▾ Profile
            </p>
            {EXPLORER_ORDER.filter((key) => key !== "readme").map((key) => (
              <SidebarFile key={key} fileKey={key} active={active === key} />
            ))}
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <div
            className="flex items-center gap-2 px-4 py-3"
            style={{ borderBottom: "1px solid rgba(255,255,255,0.09)" }}
          >
            <FileBadge label={file.badge} color={file.color} />
            <span className="text-[13px] text-[#f5f2ec]" style={{ fontFamily: mono }}>
              {file.name}
            </span>
          </div>

          <div
            className="thin-scrollbar overflow-x-auto px-4 py-5 text-[13px] leading-[1.8] sm:text-[14.5px]"
            style={{ fontFamily: mono, minHeight: "22rem" }}
          >
            {lines.map((line) => (
              <div key={line.num} className="flex gap-4">
                <span className="w-6 shrink-0 select-none text-right text-[#a8b0ac]/70">
                  {line.num}
                </span>
                <pre className="m-0 whitespace-pre-wrap font-[inherit]">{line.node}</pre>
              </div>
            ))}
          </div>
        </div>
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
          <span>{file.lang}</span>
          <span>UTF-8</span>
          <span>{file.name}</span>
        </div>
      </div>
    </div>
  );
}
