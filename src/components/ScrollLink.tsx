"use client";

import type { ReactNode } from "react";
import { scrollToTarget } from "@/lib/motion";

/** A normal link to a section that also scrolls smoothly. */
export default function ScrollLink({ to, className, children }: { to: `#${string}`; className?: string; children: ReactNode }) {
  return (
    <a
      href={to}
      className={className}
      onClick={(e) => {
        e.preventDefault();
        scrollToTarget(to === "#top" ? 0 : to);
      }}
    >
      {children}
    </a>
  );
}
