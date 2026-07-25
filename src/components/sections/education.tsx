"use client";

import {
  GraduationCap,
  Mountain,
  CalendarDays,
  BookOpen,
  Code2,
  Trophy,
  Target,
} from "lucide-react";
import { useLocale } from "@/lib/locale-context";
import { content } from "@/lib/content";
import { SectionHeader } from "@/components/section-header";
import { EducationCard } from "@/components/education/EducationCard";
import { Stagger } from "@/components/motion/Stagger";
import { Reveal } from "@/components/motion/Reveal";

const STAT_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  years: CalendarDays,
  institutions: BookOpen,
  courses: Code2,
  achievements: Trophy,
  goal: Target,
};

export function Education() {
  const { locale } = useLocale();
  const t = content[locale].education;

  return (
    <section id="education" className="py-12 sm:py-16 bg-muted/40">
      <div className="section-container">
        {/* Header + highlight box */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <SectionHeader index="05" title={t.title} subtitle={t.subtitle} />

          <Reveal
            delay={0.1}
            className="beam-border relative w-full max-w-md shrink-0 overflow-hidden rounded-[24px] border border-border bg-card/60 p-6 backdrop-blur-xl"
          >
            <Mountain className="pointer-events-none absolute -bottom-3 right-2 h-24 w-24 text-[#6C63FF]/10" />
            <div className="flex items-start gap-3.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#6C63FF]/10 text-[#6C63FF] ring-1 ring-inset ring-[#6C63FF]/15 dark:bg-[#6C63FF]/15">
                <GraduationCap className="h-5 w-5" />
              </span>
              <p className="text-sm leading-relaxed text-muted-foreground">{t.highlight.body}</p>
            </div>
          </Reveal>
        </div>

        {/* Timeline */}
        <Stagger className="mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
          {t.items.map((item) => (
            <EducationCard key={item.id} item={item} />
          ))}
        </Stagger>

        {/* Stats footer */}
        <Reveal className="mt-10 rounded-[24px] border border-border bg-card/60 p-6 backdrop-blur-xl sm:p-8">
          <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
            {t.stats.map((stat) => {
              const Icon = STAT_ICONS[stat.id] ?? Target;
              return (
                <div key={stat.id} className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#6C63FF]/10 text-[#6C63FF] ring-1 ring-inset ring-[#6C63FF]/15 dark:bg-[#6C63FF]/15">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xl font-bold leading-none text-foreground">{stat.value}</p>
                    <p className="mt-1 text-xs leading-tight text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
