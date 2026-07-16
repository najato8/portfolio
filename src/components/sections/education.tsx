"use client";

import { useLocale } from "@/lib/locale-context";
import { content } from "@/lib/content";
import { SectionHeader } from "@/components/section-header";

export function Education() {
  const { locale } = useLocale();
  const t = content[locale].education;

  return (
    <section id="education" className="py-20 sm:py-28 bg-muted/40">
      <div className="section-container">
        <SectionHeader index="05" title={t.title} subtitle={t.subtitle} />

        <ol className="mt-12 relative border-l border-border max-w-3xl">
          {t.items.map((item, i) => (
            <li key={i} className="relative pl-8 pb-10 last:pb-0">
              <span className="absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-background bg-accent" />
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base sm:text-lg font-semibold">{item.school}</h3>
                <span className="font-mono text-xs text-muted-foreground">{item.dates}</span>
              </div>
              <p className="mt-1 text-sm text-accent">{item.degree}</p>
              {item.notes.length > 0 && (
                <ul className="mt-3 space-y-1.5">
                  {item.notes.map((n) => (
                    <li
                      key={n}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      <span>{n}</span>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
