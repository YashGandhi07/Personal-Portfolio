import type { Segment } from "@/lib/ide-files";

/** Syntax-coloured text, with real links where a segment carries an href. */
export default function Segments({ segments }: { segments: Segment[] }) {
  return segments.map((s, i) =>
    s.href ? (
      <a
        key={i}
        href={s.href}
        target={s.href.startsWith("http") ? "_blank" : undefined}
        rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
        className={`${s.className} underline-offset-4 hover:text-[#f5f2ec]`}
      >
        {s.text}
      </a>
    ) : (
      <span key={i} className={s.className}>
        {s.text}
      </span>
    )
  );
}
