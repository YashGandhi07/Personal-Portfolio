"use client";

import "lenis/dist/lenis.css";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { scroller } from "@/lib/motion";

/** Buttons lean towards the cursor. Returns the cleanup. */
function followCursor() {
  const stop = new AbortController();
  const on = (el: HTMLElement, type: "pointermove" | "pointerleave", run: (e: PointerEvent) => void) =>
    el.addEventListener(type, run, { signal: stop.signal });

  const magnets = gsap.utils.toArray<HTMLElement>("[data-magnet]");
  for (const el of magnets) {
    const x = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
    const y = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
    on(el, "pointermove", (e) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - r.left - r.width / 2) * 0.25);
      y((e.clientY - r.top - r.height / 2) * 0.35);
    });
    on(el, "pointerleave", () => {
      x(0);
      y(0);
    });
  }
  return () => {
    stop.abort();
    gsap.set(magnets, { clearProps: "transform" });
  };
}

/** Smooth scrolling, and the entrance of everything marked data-reveal, data-split or data-decode. */
export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({ lerp: 0.1 });
      scroller.current = lenis;
      // One clock for both, so scroll animations never lag behind the page.
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      gsap.set("[data-reveal]", { opacity: 0, y: 34 });
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 88%",
        once: true,
        onEnter: (items) => gsap.to(items, { opacity: 1, y: 0, duration: 1.1, stagger: 0.1, ease: "expo.out", clearProps: "transform" }),
      });

      // Headings rise letter by letter out of a hidden line.
      const headings = gsap.utils.toArray<HTMLElement>("[data-split]").map((el) =>
        SplitText.create(el, {
          type: "chars",
          mask: "chars",
          onSplit: (split) => {
            gsap.from(split.chars, { yPercent: 110, duration: 0.9, stagger: 0.028, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 88%", once: true }, onComplete: () => split.revert() });
          },
        }),
      );
      gsap.utils.toArray<HTMLElement>("[data-decode]").forEach((el, i) => {
        gsap.to(el, { duration: 0.9, delay: 0.25 + i * 0.17, ease: "none", scrambleText: { text: el.textContent!, chars: "01<>/{}" } });
      });
      const release = window.matchMedia("(hover: hover)").matches ? followCursor() : undefined;

      // Leaving the homepage: the text lifts away while the skyline stays behind a little.
      gsap
        .timeline({ scrollTrigger: { trigger: "#top", start: "bottom bottom", end: "bottom top", scrub: true }, defaults: { ease: "none" } })
        // Full brightness is stated: read from the page, it could be caught halfway through the entrance and stay dark.
        .fromTo("[data-hero-text]", { yPercent: 0, opacity: 1 }, { yPercent: -14, opacity: 0, duration: 0.7 }, 0)
        .to(".skyline", { yPercent: 22, duration: 1 }, 0)
        .fromTo(".skyline", { opacity: 1 }, { opacity: 0.25, duration: 0.6 }, 0.4);

      return () => {
        release?.();
        headings.forEach((h) => h.revert());
        gsap.ticker.remove(tick);
        lenis.destroy();
        scroller.current = null;
      };
    });
    // The timeline draws itself from one job to the next. Its line runs down on small screens.
    for (const [screen, axis] of [["(min-width: 64rem)", "scaleX"], ["(max-width: 63.99rem)", "scaleY"]]) {
      media.add(`${screen} and (prefers-reduced-motion: no-preference)`, () => {
        const line = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: "[data-timeline]", start: "top 82%", end: "clamp(bottom 62%)", scrub: 0.6 } });
        gsap.utils.toArray<HTMLElement>("[data-timeline] > li").forEach((job, i) => {
          line
            .from(job.querySelector("[data-segment]"), { [axis]: 0, duration: 1 }, i)
            .from(job.querySelector("[data-dot]"), { scale: 0.3, opacity: 0.25, duration: 0.4 }, axis === "scaleX" ? i + 0.3 : i)
            .from(job.querySelectorAll("[data-detail]"), { opacity: 0.12, y: 14, duration: 0.5 }, axis === "scaleX" ? i + 0.25 : i);
        });
      });
    }
    return () => media.revert();
  }, []);
  return null;
}
