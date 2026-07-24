"use client";

import Image from "next/image";
import { Brain, BarChart3, Lightbulb, GraduationCap } from "lucide-react";
import { FloatingCard } from "./FloatingCard";
import { HeroNeural } from "./HeroNeural";
import { useParallax } from "./use-mouse-parallax";

type Card = { id: "curious" | "analytical" | "problem" | "learner"; label: string };

const CARD_ICONS = {
  curious: Brain,
  analytical: BarChart3,
  problem: Lightbulb,
  learner: GraduationCap,
} as const;

/** Corners of the avatar: top-left, top-right, middle-left, bottom-right. */
const CARD_META: Record<Card["id"], { className: string; delay: number; floatDuration: number }> = {
  curious: { className: "left-1 top-[3%] sm:-left-6", delay: 0.7, floatDuration: 5 },
  analytical: { className: "right-1 -top-1 sm:-right-6", delay: 0.9, floatDuration: 6 },
  problem: { className: "left-0 top-[45%] sm:-left-10", delay: 1.1, floatDuration: 5.5 },
  learner: { className: "right-0 bottom-[20%] sm:-right-8", delay: 1.3, floatDuration: 6.5 },
};

export function HeroAvatar({ cards, alt }: { cards: Card[]; alt: string }) {
  const parallaxRef = useParallax<HTMLDivElement>(-20);

  return (
    <div
      ref={parallaxRef}
      className="relative mx-auto w-full max-w-[440px] sm:max-w-[560px]"
    >
      {/* Faint neural-network accent behind her, upper-right */}
      <HeroNeural className="pointer-events-none absolute -right-2 -top-4 -z-10 h-auto w-[46%] opacity-[0.18] sm:-right-6" />

      {/* Subtle purple→blue radial glow behind her (not a solid background) */}
      <div className="absolute inset-x-[4%] top-[4%] bottom-[12%] rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.32),rgba(79,70,229,0.14)_50%,transparent_72%)] blur-3xl dark:bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.30),rgba(59,60,190,0.18)_50%,transparent_74%)]" />

      {/* Avatar — clean ML cutout, transparent, floats above the canvas */}
      <div className="hero-float relative aspect-[1054/960]">
        <Image
          src="/najat-v4.png"
          alt={alt}
          fill
          priority
          sizes="(max-width: 1024px) 90vw, 560px"
          className="object-contain drop-shadow-[0_18px_34px_rgba(76,29,149,0.18)]"
        />
      </div>

      {/* Soft grounding shadow beneath her for depth (theme-aware) */}
      <div className="absolute inset-x-[24%] bottom-[7%] h-6 rounded-[50%] bg-violet-900/15 blur-lg dark:bg-black/45" />

      {/* Floating skill cards around her */}
      {cards.map((card) => {
        const meta = CARD_META[card.id];
        return (
          <FloatingCard
            key={card.id}
            icon={CARD_ICONS[card.id]}
            label={card.label}
            className={meta.className}
            delay={meta.delay}
            floatDuration={meta.floatDuration}
          />
        );
      })}
    </div>
  );
}
