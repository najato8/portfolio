"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { useParallax } from "@/components/hero/use-mouse-parallax";

/** Deterministic particle field (no Math.random → no hydration mismatch). */
const DOTS = [
  { top: "12%", left: "16%", d: "3.8s", delay: "0s" },
  { top: "24%", left: "82%", d: "4.4s", delay: "0.7s" },
  { top: "44%", left: "8%", d: "3.9s", delay: "1.2s" },
  { top: "58%", left: "70%", d: "4.8s", delay: "0.4s" },
  { top: "68%", left: "34%", d: "4.1s", delay: "1.7s" },
  { top: "82%", left: "88%", d: "4.6s", delay: "1s" },
  { top: "88%", left: "22%", d: "3.7s", delay: "1.4s" },
];

/**
 * One cohesive ambient canvas for the whole page: soft purple radial gradients,
 * a whisper-faint dotted grid, faint neural lines, and drifting particles.
 * Fixed to the viewport so it sits behind every section as you scroll, at
 * 5–12% strength so it never competes with the content. Layers parallax with
 * the pointer (GSAP) and the neural lines drift on scroll (ScrollTrigger).
 */
export function PageBackground() {
  const gridRef = useParallax<HTMLDivElement>(10);
  const dotsRef = useParallax<HTMLDivElement>(45);
  const neuralRef = useRef<SVGSVGElement>(null);

  useGSAP(() => {
    if (prefersReducedMotion() || !neuralRef.current) return;
    gsap.to(neuralRef.current, {
      yPercent: 12,
      ease: "none",
      scrollTrigger: {
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.5,
      },
    });
  });

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Soft purple radial washes anchored to the viewport corners */}
      <div className="absolute inset-0 bg-[radial-gradient(48%_42%_at_84%_6%,rgba(139,92,246,0.12),transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(42%_38%_at_10%_40%,rgba(99,102,241,0.07),transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(45%_40%_at_62%_102%,rgba(124,58,237,0.06),transparent_70%)]" />

      {/* Whisper-faint dotted grid */}
      <div ref={gridRef} className="hero-grid absolute inset-0" />

      {/* Faint neural lines across the whole canvas */}
      <svg
        ref={neuralRef}
        className="absolute inset-0 h-full w-full opacity-[0.05]"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 1200 800"
      >
        <g fill="none" stroke="#8b5cf6" strokeWidth="1" strokeLinecap="round">
          <path d="M120,180 L360,260 L300,480 L560,560" />
          <path d="M360,260 L620,180 L820,320" />
          <path d="M560,560 L820,320 L1040,440" />
          <path d="M300,480 L560,560 L640,720" />
          <path d="M820,320 L900,140" />
        </g>
      </svg>

      {/* Drifting particles */}
      <div ref={dotsRef} className="absolute inset-0">
        {DOTS.map((dot, i) => (
          <span
            key={i}
            className="hero-twinkle absolute h-1 w-1 rounded-full bg-violet-500/40"
            style={
              {
                top: dot.top,
                left: dot.left,
                "--twinkle-duration": dot.d,
                "--twinkle-delay": dot.delay,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
    </div>
  );
}
