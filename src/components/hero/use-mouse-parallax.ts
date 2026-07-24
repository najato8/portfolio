"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

/**
 * Returns a ref to attach to any element; the element then parallaxes with the
 * pointer at a rate set by `factor` (px of travel at the screen edge). Uses
 * GSAP `quickTo` for smoothed, GPU-friendly updates. No-op under reduced motion.
 */
export function useParallax<T extends HTMLElement = HTMLDivElement>(factor: number) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3" });

    const onMove = (e: MouseEvent) => {
      xTo((e.clientX / window.innerWidth - 0.5) * factor);
      yTo((e.clientY / window.innerHeight - 0.5) * factor);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      gsap.to(el, { x: 0, y: 0, duration: 0.4 });
    };
  }, [factor]);

  return ref;
}
