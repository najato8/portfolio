"use client";

import {
  Zap,
  Sparkles,
  Puzzle,
  ScanSearch,
  MessagesSquare,
  Users,
  Shuffle,
  Clock,
  GraduationCap,
} from "lucide-react";
import { useLocale } from "@/lib/locale-context";
import { content } from "@/lib/content";
import { SectionHeader } from "@/components/section-header";
import { SkillCard } from "@/components/skills/SkillCard";
import { Stagger } from "@/components/motion/Stagger";
import { Reveal } from "@/components/motion/Reveal";

const COMPETENCY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "problem-solving": Puzzle,
  analytical: ScanSearch,
  communication: MessagesSquare,
  teamwork: Users,
  adaptability: Shuffle,
  time: Clock,
  learning: GraduationCap,
};

export function Skills() {
  const { locale } = useLocale();
  const t = content[locale].skills;

  return (
    <section id="skills" className="py-12 sm:py-16 bg-muted/40">
      <div className="section-container">
        {/* Header + highlight box */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <SectionHeader index="03" title={t.title} subtitle={t.subtitle} />

          <Reveal delay={0.1} className="beam-border relative w-full max-w-md shrink-0 overflow-hidden rounded-[24px] border border-border bg-card/60 p-6 backdrop-blur-xl">
            <div className="flex items-start gap-3.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#6C63FF]/10 text-[#6C63FF] ring-1 ring-inset ring-[#6C63FF]/15 dark:bg-[#6C63FF]/15">
                <Zap className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-bold text-foreground">{t.highlight.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {t.highlight.body}
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Category cards */}
        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.categories.map((category) => (
            <SkillCard key={category.id} category={category} />
          ))}
        </Stagger>

        {/* Core competencies */}
        <Reveal className="mt-8 rounded-[24px] border border-border bg-card/60 p-6 backdrop-blur-xl sm:p-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center">
            <div className="lg:w-72 lg:shrink-0">
              <div className="flex items-center gap-2.5">
                <Sparkles className="h-5 w-5 text-[#6C63FF]" />
                <h3 className="font-bold text-foreground">{t.competenciesTitle}</h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {t.competenciesSubtitle}
              </p>
            </div>

            <Stagger
              stagger={0.05}
              className="grid flex-1 grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 lg:border-l lg:border-border lg:pl-8"
            >
              {t.competencies.map((c) => {
                const Icon = COMPETENCY_ICONS[c.id] ?? Sparkles;
                return (
                  <div key={c.id} className="group flex flex-col items-center text-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#6C63FF]/10 text-[#6C63FF] ring-1 ring-inset ring-[#6C63FF]/15 transition-transform duration-300 group-hover:-translate-y-1 dark:bg-[#6C63FF]/15">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="mt-3 text-xs font-semibold leading-tight text-foreground">
                      {c.name}
                    </span>
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#6C63FF]" />
                  </div>
                );
              })}
            </Stagger>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
