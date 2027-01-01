"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { reducedMotion, useOnScreen } from "@/lib/motion";
import { TECH, constellation, scatter, usedIn } from "@/lib/tech";
import { Heading } from "./ui";

export default function TechStack() {
  const section = useRef<HTMLElement>(null);
  const title = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const visible = useOnScreen(section, "100px");
  const [layout, setLayout] = useState<ReturnType<typeof scatter> | null>(null);
  const placed = layout !== null;
  const [active, setActive] = useState<number | null>(null);
  const lines = layout && active !== null ? constellation(active, layout.items) : [];
  const lit = new Set([active, ...lines.map((l) => l.to)]);
  const works = active === null ? [] : usedIn(TECH[active].name);
  const caption = active !== null && works.length ? <><span className="font-medium text-white">{TECH[active].name}</span> in {works.join(", ")}</> : null;

  // Phones resize the window when the address bar hides, so only a new width counts.
  useEffect(() => {
    let width = 0;
    const place = () => {
      const el = section.current!;
      if (el.clientWidth === width) return;
      width = el.clientWidth;
      const t = title.current!;
      const pad = 24;
      setLayout(scatter(TECH.length, width, Math.max(window.innerHeight, 640), { x: t.offsetLeft - pad, y: 0, w: t.offsetWidth + pad * 2, h: t.offsetTop + t.offsetHeight + pad }));
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(section.current!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!layout) return;
    gsap.registerPlugin(ScrollTrigger);
    // The section's height just changed, so everything below it moved.
    ScrollTrigger.refresh();
  }, [layout]);

  useEffect(() => {
    if (!placed || reducedMotion()) return;
    const context = gsap.context(() => {
      // The logos fly in from around the screen and land as the section arrives.
      const away = gsap.utils.random(-1, 1, 0.01, true);
      gsap.from("li", {
        x: () => away() * window.innerWidth * 0.45,
        y: () => 120 + away() * window.innerHeight * 0.55,
        rotation: () => away() * 90,
        scale: 0.2,
        opacity: 0,
        ease: "power2.out",
        stagger: { amount: 0.35, from: "random" },
        scrollTrigger: { trigger: section.current, start: "top 85%", end: "top 5%", scrub: 0.8 },
      });
    }, list);
    return () => context.revert();
  }, [placed]);

  function follow(e: PointerEvent<HTMLElement>) {
    if (e.pointerType !== "mouse" || reducedMotion()) return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - box.left) / box.width) * 2 - 1;
    const y = ((e.clientY - box.top) / box.height) * 2 - 1;
    gsap.to(list.current, { "--x": x, "--y": y, duration: 1.2, ease: "power3.out", overwrite: "auto" });
  }

  return (
    <section ref={section} id="tech" onPointerMove={follow} onClick={() => setActive(null)} data-paused={visible ? undefined : ""} className="relative min-h-svh overflow-clip border-t border-line" style={{ height: layout?.height }}>
      <div ref={title} className={`relative mx-auto w-fit max-w-[calc(100%-2.5rem)] pt-20 md:max-w-[36rem] md:[&_p:last-of-type]:transition-opacity ${caption ? "md:[&_p:last-of-type]:opacity-0!" : ""}`}>
        <Heading center title="Tech stack" text="Pick a logo: many show the work I used them in." />
        {/* Takes the place of the sentence above. */}
        {caption ? <div aria-hidden="true" className="absolute bottom-0 left-1/2 hidden -translate-x-1/2 whitespace-nowrap text-[15px] leading-6 text-muted md:block">{caption}</div> : null}
      </div>
      {layout ? (
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full">
          {lines.map(({ from, to, depth }) => (
            <line
              key={`${active}-${to}`}
              x1={layout.items[from].x} y1={layout.items[from].y} x2={layout.items[to].x} y2={layout.items[to].y}
              pathLength={1} stroke="#93c5fd" strokeOpacity={0.55} strokeWidth={1.25}
              className="draw" style={{ animationDelay: `${depth * 0.09}s` }}
            />
          ))}
        </svg>
      ) : null}
      <ul ref={list} className={layout ? "absolute inset-0" : "invisible absolute inset-0"}>
        {TECH.map((tech, i) => {
          const at = layout?.items[i];
          return (
            <li
              key={tech.name}
              className="absolute hover:z-10"
              style={at && { left: at.x - at.size / 2, top: at.y - at.size / 2, width: at.size, height: at.size }}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              onPointerLeave={(e) => e.pointerType === "mouse" && setActive(null)}
              onClick={(e) => {
                e.stopPropagation();
                setActive(i);
              }}
            >
              <div className="floating depth size-full transition-opacity duration-500" style={{ opacity: lit.has(i) ? 1 : works.length ? 0.16 : [0.7, 0.85, 0.6, 0.78, 0.55][i % 5], "--depth": 4 + ((i * 3) % 5) * 2, animationDuration: `${3.2 + (i % 7) * 0.42}s`, animationDelay: `${-(i % 9) * 0.83}s` } as CSSProperties}>
                <div className="group relative grid size-full place-items-center rounded-2xl border border-white/8 bg-white/4 shadow-[0_4px_20px_rgb(0_0_0/0.3)] transition duration-300 ease-out hover:scale-120 hover:border-white/20 hover:bg-[#17171c]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={tech.file} alt={tech.name} loading="lazy" draggable={false} className="size-[56%] object-contain" />
                  <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-full mt-1.5 -translate-x-1/2 whitespace-nowrap rounded-md border border-line bg-card px-2 py-0.5 text-[11px] font-medium opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    {tech.name}
                  </span>
                  {usedIn(tech.name).length ? <span className="sr-only">, used in {usedIn(tech.name).join(", ")}</span> : null}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 flex items-end justify-center md:hidden">
        <p className={`sticky bottom-6 mb-6 max-w-[calc(100%-2.5rem)] rounded-2xl border border-line bg-card/95 px-5 py-2.5 text-center text-sm text-muted text-balance transition-opacity duration-300 ${caption ? "" : "opacity-0"}`}>
          {caption ?? "\u00a0"}
        </p>
      </div>
    </section>
  );
}
