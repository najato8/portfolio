"use client";

import { useEffect } from "react";

/** Height reserved under the fixed nav when landing on a section. */
const NAV_OFFSET = 72;
/** Duration bounds (ms) — scaled by distance so near/far both feel right. */
const MIN_DURATION = 450;
const MAX_DURATION = 950;

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Tuned smooth scrolling for in-page anchor links (nav items, hero buttons,
 * footer). Replaces the browser's fixed-speed `scroll-behavior: smooth` with a
 * distance-aware, eased animation. Falls back to an instant jump when the user
 * prefers reduced motion.
 */
export function SmoothScroll() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const el = e.target instanceof Element ? e.target.closest('a[href^="#"]') : null;
      if (!el) return;

      const href = el.getAttribute("href");
      if (!href || href === "#") return;

      const target = document.getElementById(decodeURIComponent(href.slice(1)));
      if (!target) return;

      e.preventDefault();

      const destination = Math.max(
        0,
        target.getBoundingClientRect().top + window.scrollY - NAV_OFFSET,
      );

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        window.scrollTo(0, destination);
        history.pushState(null, "", href);
        return;
      }

      const start = window.scrollY;
      const distance = destination - start;
      if (Math.abs(distance) < 2) return;

      const duration = Math.min(
        MAX_DURATION,
        Math.max(MIN_DURATION, Math.abs(distance) * 0.6),
      );
      const startTime = performance.now();

      const step = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1);
        window.scrollTo(0, start + distance * easeInOutCubic(progress));
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          history.pushState(null, "", href);
        }
      };
      requestAnimationFrame(step);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
