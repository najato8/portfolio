"use client";

import { useEffect, useRef, useState } from "react";
import { Tent, Megaphone, Sprout, Puzzle, FileText, ChevronLeft, ChevronRight } from "lucide-react";
import type { BeyondCard as BeyondCardData } from "@/lib/content";
import { gsap, useGSAP, prefersReducedMotion, EASE } from "@/lib/gsap";

type IconType = React.ComponentType<{ className?: string }>;

const CARD_ICONS: Record<string, IconType> = {
  "summer-camps": Tent,
  "student-association": Megaphone,
  volunteering: Sprout,
  "creative-community": Puzzle,
};

export function BeyondDetail({ card }: { card: BeyondCardData }) {
  const Icon = CARD_ICONS[card.id] ?? FileText;
  const panelRef = useRef<HTMLDivElement>(null);

  // Re-animate the panel whenever the selected experience changes.
  useGSAP(
    () => {
      if (prefersReducedMotion() || !panelRef.current) return;
      gsap.fromTo(
        panelRef.current,
        { opacity: 0, x: 24 },
        { opacity: 1, x: 0, duration: 0.5, ease: EASE },
      );
    },
    { dependencies: [card.id], scope: panelRef },
  );

  return (
    <div
      ref={panelRef}
      className="beam-border relative flex h-full flex-col overflow-hidden rounded-[24px] border border-border bg-card/60 p-5 shadow-sm backdrop-blur-xl sm:p-7"
    >
      {/* Carousel — remounts per experience (key) so it resets to the first slide */}
      <Carousel key={card.id} images={card.images} alt={card.title} />

      {/* Meta */}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7C74FF] to-[#6C63FF] text-white shadow-[0_8px_20px_-6px_rgba(108,99,255,0.6)]">
          <Icon className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <h3 className="text-xl font-bold tracking-tight text-foreground">{card.title}</h3>
          <p className="text-sm font-semibold text-[#6C63FF]">{card.role}</p>
        </div>
        <span className="ml-auto rounded-full bg-muted/70 px-3 py-1 font-mono text-xs text-muted-foreground">
          {card.period}
        </span>
      </div>

      <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{card.description}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {card.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full border border-[#6C63FF]/20 bg-[#6C63FF]/[0.07] px-3 py-1 text-xs font-medium text-foreground/80 dark:bg-[#6C63FF]/12"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

function Carousel({ images, alt }: { images: string[]; alt: string }) {
  const [index, setIndex] = useState(0);
  const n = images.length;
  const go = (dir: number) => setIndex((p) => (p + dir + n) % n);

  // Auto-advance; pause while the pointer is over the carousel.
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || n <= 1) return;
    const t = setInterval(() => setIndex((p) => (p + 1) % n), 5000);
    return () => clearInterval(t);
  }, [paused, n]);

  return (
    <div
      className="group/carousel relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-muted/40"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Track */}
      <div
        className="flex h-full transition-transform duration-500 ease-out motion-reduce:transition-none"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {images.map((src) => (
          <div key={src} className="relative h-full w-full shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              aria-hidden
              alt=""
              className="absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-2xl"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={alt}
              loading="lazy"
              className="relative h-full w-full object-contain"
            />
          </div>
        ))}
      </div>

      {n > 1 && (
        <>
          <CarouselButton side="left" onClick={() => go(-1)} />
          <CarouselButton side="right" onClick={() => go(1)} />

          {/* Dots */}
          <div className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-1.5">
            {images.map((src, i) => (
              <button
                key={src}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === index ? "w-5 bg-white" : "w-1.5 bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function CarouselButton({ side, onClick }: { side: "left" | "right"; onClick: () => void }) {
  const Icon = side === "left" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      aria-label={side === "left" ? "Previous" : "Next"}
      onClick={onClick}
      className={`absolute top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-black/35 text-white opacity-0 backdrop-blur-sm transition-all duration-200 hover:bg-black/55 focus-visible:opacity-100 group-hover/carousel:opacity-100 ${
        side === "left" ? "left-3" : "right-3"
      }`}
    >
      <Icon className="h-4 w-4" />
    </button>
  );
}
