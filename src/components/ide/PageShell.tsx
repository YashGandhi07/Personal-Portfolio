import type { ReactNode } from "react";
import { RESUME_PATH } from "@/lib/portfolio-content";
import { NeuralNetBackground } from "@/components/hud-effects";

export default function PageShell({
  children,
  background,
  maxWidthClassName = "max-w-5xl",
  backHref = "/about",
}: {
  children: ReactNode;
  background?: string;
  maxWidthClassName?: string;
  backHref?: string;
}) {
  return (
    <main
      className="relative min-h-screen text-[#f5f2ec]"
      style={{
        fontFamily: "var(--font-display), Inter, system-ui, sans-serif",
        background,
      }}
    >
      <NeuralNetBackground />

      <a
        href={backHref}
        className="fixed left-6 top-6 z-20 inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 text-sm font-semibold text-black transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-neutral-200 sm:left-8 sm:top-8"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
          <path
            d="M19 12H5M5 12L12 19M5 12L12 5"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        Back
      </a>
      <a
        href={RESUME_PATH}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed right-6 top-6 z-20 inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 text-sm font-semibold text-black transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-neutral-200 sm:right-8 sm:top-8"
      >
        View Resume
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
          <path
            d="M7 17L17 7M17 7H8M17 7V16"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </a>

      <div className={`mx-auto ${maxWidthClassName} px-6 py-16 sm:px-10`}>{children}</div>
    </main>
  );
}
