import type { ReactNode } from "react";

const PATHS = {
  arrow: "M5.5 18.5 18.5 5.5M8 5.5h10.5V16",
  external: "M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5",
  branch: "M8.5 15.5 14 10M5 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM17 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  down: "M12 4v16M6 14l6 6 6-6",
  close: "M6 6l12 12M18 6 6 18",
  plus: "M12 5v14M5 12h14",
};

export function Icon({ name, className = "size-[1.1em]" }: { name: keyof typeof PATHS; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path d={PATHS[name]} />
    </svg>
  );
}

export function Heading({ label, title, text, center = false }: { label?: string; title: string; text?: string; center?: boolean }) {
  return (
    <div className={center ? "text-center" : ""}>
      {label ? <p data-reveal className="mb-3 font-mono text-[12px] uppercase leading-4 tracking-[0.3em] text-[#b4b4bd]">{label}</p> : null}
      <h2 data-split className={`font-semibold leading-tight ${label ? "text-[clamp(1.8rem,2.45vw,2.2rem)] tracking-[-0.03em]" : "text-[clamp(1.6rem,2.4vw,2rem)] tracking-[-0.02em]"}`}>{title}</h2>
      {text ? <p data-reveal className={`text-base text-muted text-pretty ${label ? "mt-3" : "mt-2"}`}>{text}</p> : null}
    </div>
  );
}

/** Opens in a new tab and says so to screen readers. */
export function External({ href, className, magnet, children }: { href: string; className?: string; magnet?: boolean; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className} data-magnet={magnet}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
