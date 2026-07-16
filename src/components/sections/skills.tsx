"use client";

import { useLocale } from "@/lib/locale-context";
import { content } from "@/lib/content";
import { SectionHeader } from "@/components/section-header";

export function Skills() {
  const { locale } = useLocale();
  const t = content[locale].skills;

  return (
    <section id="skills" className="py-20 sm:py-28 bg-muted/40">
      <div className="section-container">
        <SectionHeader index="03" title={t.title} subtitle={t.subtitle} />

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {t.groups.map((group) => (
            <div
              key={group.name}
              className="rounded-xl border border-border bg-card p-6"
            >
              <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground">
                {group.name}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-border bg-background px-3 py-1.5 text-sm font-medium"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-xl border border-border bg-card p-6">
          <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground">
            {t.languagesTitle}
          </h3>
          <div className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
            {t.languages.map((lang) => (
              <div key={lang.name} className="flex items-baseline gap-2">
                <span className="text-base font-medium">{lang.name}</span>
                <span className="text-sm text-muted-foreground">— {lang.level}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
