import { useEffect, useState, type RefObject } from "react";
import type Lenis from "lenis";

export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** True while the element is on screen, or within `margin` of it. Used to load and pause heavy work. */
export function useOnScreen(ref: RefObject<Element | null>, margin = "0px") {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: margin });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, margin]);
  return visible;
}

/** The page's smooth scroller. Empty when the visitor prefers reduced motion. */
export const scroller: { current: Lenis | null } = { current: null };

export function scrollToTarget(target: string | number) {
  if (scroller.current) return scroller.current.scrollTo(target, { duration: 1.6, easing: (t) => (t < 0.5 ? 8 * t ** 4 : 1 - (2 - 2 * t) ** 4 / 2) });
  if (typeof target === "number") window.scrollTo({ top: target });
  else document.querySelector(target)?.scrollIntoView();
}
