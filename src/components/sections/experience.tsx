"use client";

import { Briefcase, MapPin, ArrowUpRight } from "lucide-react";
import { useLocale } from "@/lib/locale-context";
import { content } from "@/lib/content";
import { SectionHeader } from "@/components/section-header";
import { Stagger } from "@/components/motion/Stagger";

export function Experience() {
  const { locale } = useLocale();
  const t = content[locale].experience;

  return (
    <section id="experience" className="py-20 sm:py-28">
      <div className="section-container">
        <SectionHeader index="04" title={t.title} subtitle={t.subtitle} />

        <Stagger className="mt-12 grid gap-6 sm:gap-8 md:grid-cols-2">
          {t.items.map((item, i) => (
            <article
              key={i}
              className="group relative flex h-full flex-col rounded-[24px] border border-border bg-card/60 p-7 shadow-sm backdrop-blur-xl transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1.5 hover:border-[#6C63FF]/60 hover:shadow-[0_22px_50px_-16px_rgba(108,99,255,0.45)] motion-reduce:hover:translate-y-0 sm:p-8"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7C74FF] to-[#6C63FF] text-white shadow-[0_8px_20px_-6px_rgba(108,99,255,0.6)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105 motion-reduce:transform-none">
                  <Briefcase className="h-5 w-5" />
                </span>
                <span className="rounded-full bg-[#6C63FF]/10 px-3 py-1 font-mono text-xs font-medium text-[#6C63FF]">
                  {item.dates}
                </span>
              </div>

              <h3 className="mt-5 text-xl font-bold tracking-tight text-foreground">{item.role}</h3>
              <p className="mt-1 text-sm font-semibold text-[#6C63FF]">{item.company}</p>
              <p className="mt-1.5 flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#6C63FF]/70" />
                {item.location}
              </p>

              <span className="mt-5 h-0.5 w-8 rounded-full bg-[#6C63FF]/40" />

              <ul className="mt-5 space-y-2.5">
                {item.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm text-foreground/85">
                    <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[#6C63FF]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
