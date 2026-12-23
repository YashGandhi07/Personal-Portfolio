"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { EXPLORER_FILES, EXPLORER_GROUPS, type FileKey } from "@/lib/ide-files";
import { FileBadge } from "@/components/ide/shared";

export default function Explorer({ active, onOpen }: { active: FileKey | null; onOpen: (key: FileKey) => void }) {
  const [closed, setClosed] = useState<Record<string, boolean>>({});

  return (
    <>
      <div className="ws-pane-head">
        <span>explorer</span>
      </div>
      <nav aria-label="Files" className="thin-scrollbar ws-mono min-h-0 flex-1 overflow-y-auto py-2 text-[12.5px]">
        {EXPLORER_GROUPS.map((group) => {
          const open = !closed[group.label];
          return (
            <div key={group.label} className="mb-2">
              <button
                type="button"
                aria-expanded={open}
                onClick={() => setClosed((c) => ({ ...c, [group.label]: open }))}
                className="ws-folder"
              >
                <ChevronRight size={13} className={`transition-transform duration-200 ${open ? "rotate-90" : ""}`} />
                {group.label}/
              </button>
              <div className="ws-tree" data-open={open} inert={!open}>
                <div className="min-h-0 overflow-hidden">
                  {group.files.map((key) => {
                    const file = EXPLORER_FILES[key];
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => onOpen(key)}
                        aria-current={active === key ? "true" : undefined}
                        className="ws-file"
                        style={{ "--file": file.color } as React.CSSProperties}
                      >
                        <FileBadge label={file.badge} color={file.color} />
                        {file.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </nav>
    </>
  );
}
