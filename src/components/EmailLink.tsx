"use client";

import type { ReactNode } from "react";
import { CONTACT_EMAIL } from "@/lib/contact";

/** Starts an email. Phones use their email app. Many computers have none set up, so there it opens a new Gmail message. */
export default function EmailLink({ className, magnet, children }: { className?: string; magnet?: boolean; children: ReactNode }) {
  return (
    <a
      href={`mailto:${CONTACT_EMAIL}`}
      className={className}
      data-magnet={magnet}
      onClick={(e) => {
        if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
        e.preventDefault();
        window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_EMAIL)}`, "_blank", "noopener");
      }}
    >
      {children}
    </a>
  );
}
