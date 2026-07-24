"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion, EASE } from "@/lib/gsap";

type IconType = React.ComponentType<{ className?: string }>;

type FloatingCardProps = {
  icon: IconType;
  label: string;
  /** Tailwind positioning classes relative to the avatar container. */
  className?: string;
  /** Entrance + float stagger, seconds. */
  delay?: number;
  /** Duration of the idle float loop, seconds. */
  floatDuration?: number;
};

export function FloatingCard({
  icon: Icon,
  label,
  className = "",
  delay = 0,
  floatDuration = 5,
}: FloatingCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        gsap.set(ref.current, { opacity: 1 });
        return;
      }
      gsap.fromTo(
        ref.current,
        { opacity: 0, scale: 0.8, y: 12 },
        { opacity: 1, scale: 1, y: 0, duration: 0.6, delay, ease: EASE },
      );
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={`absolute z-20 ${className}`} style={{ opacity: 0 }}>
      <div
        className="float-card flex items-center gap-3 rounded-2xl border border-white/60 bg-white/60 px-4 py-3 shadow-xl shadow-violet-500/10 ring-1 ring-black/[0.02] backdrop-blur-xl dark:border-white/10 dark:bg-white/10"
        style={{ "--float-d": `${floatDuration}s`, animationDelay: `${delay}s` } as React.CSSProperties}
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-indigo-500/20 text-violet-600 dark:text-violet-300">
          <Icon className="h-[18px] w-[18px]" />
        </span>
        <span className="whitespace-nowrap text-[13px] font-semibold leading-tight text-foreground">
          {label}
        </span>
      </div>
    </div>
  );
}
