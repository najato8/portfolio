"use client";

import { Brain, Target, Lightbulb, Users, Heart, Rocket } from "lucide-react";
import { useLocale } from "@/lib/locale-context";
import { content } from "@/lib/content";
import { SectionHeader } from "@/components/section-header";
import { AboutCard } from "@/components/about/AboutCard";
import { Stagger } from "@/components/motion/Stagger";

const ICONS = {
  curious: Brain,
  problem: Target,
  learning: Lightbulb,
  teamwork: Users,
  empathy: Heart,
  goal: Rocket,
} as const;

export function About() {
  const { locale } = useLocale();
  const t = content[locale].about;

  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="section-container">
        <SectionHeader index="01" title={t.title} />

        <Stagger className="mt-12 grid gap-6 sm:mt-14 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {t.cards.map((card) => (
            <AboutCard
              key={card.id}
              icon={ICONS[card.id]}
              number={card.number}
              title={card.title}
              body={card.body}
            />
          ))}
        </Stagger>
      </div>
    </section>
  );
}
