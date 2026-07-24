"use client";

import { createElement, useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion, EASE } from "@/lib/gsap";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Element to render as the wrapper. */
  as?: keyof React.JSX.IntrinsicElements;
  /** Distance (px) it rises from. */
  y?: number;
  /** Seconds to wait after it enters the viewport. */
  delay?: number;
};

/**
 * Reveals a single block on scroll (fade + rise) via a one-shot ScrollTrigger.
 * Respects reduced motion.
 */
export function Reveal({ children, className, as = "div", y = 24, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current!;
      if (prefersReducedMotion()) {
        gsap.set(el, { opacity: 1, y: 0 });
        return;
      }
      gsap.set(el, { opacity: 0, y });
      ScrollTrigger.create({
        trigger: el,
        start: "top 88%",
        once: true,
        onEnter: () => gsap.to(el, { opacity: 1, y: 0, duration: 0.6, ease: EASE, delay }),
      });
    },
    { scope: ref },
  );

  return createElement(as, { ref, className }, children);
}
