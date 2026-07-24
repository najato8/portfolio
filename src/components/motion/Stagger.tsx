"use client";

import { createElement, useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion, EASE } from "@/lib/gsap";

type StaggerProps = {
  children: React.ReactNode;
  className?: string;
  /** Element to render as the wrapper (e.g. "ol" to keep list semantics). */
  as?: keyof React.JSX.IntrinsicElements;
  /** Distance (px) each child rises from. */
  y?: number;
  /** Delay between children. */
  stagger?: number;
};

/**
 * Reveals its direct children on scroll with a GSAP `ScrollTrigger.batch`,
 * so a whole group animates in as one staggered wave. Respects reduced motion.
 */
export function Stagger({ children, className, as = "div", y = 26, stagger = 0.08 }: StaggerProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>(ref.current!.children);
      if (prefersReducedMotion()) {
        gsap.set(items, { opacity: 1, y: 0 });
        return;
      }
      gsap.set(items, { opacity: 0, y });
      ScrollTrigger.batch(items, {
        start: "top 88%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: EASE,
            stagger,
            overwrite: true,
          }),
      });
    },
    { scope: ref },
  );

  return createElement(as, { ref, className }, children);
}
