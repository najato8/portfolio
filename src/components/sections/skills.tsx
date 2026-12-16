"use client";

import { useLocale } from "@/lib/locale-context";
import { content } from "@/lib/content";
import { SectionTitle } from "@/components/section-title";

export function Skills() {
  const { locale } = useLocale();
  const t = content[locale].skills;

  return (
    <section id="competences" className="container-page flex flex-wrap gap-10 py-16 sm:py-22">
      <div className="flex-[1_1_280px]">
        <SectionTitle title={t.title} subtitle={t.subtitle} />
      </div>
      <dl className="flex min-w-0 flex-[2_1_520px] flex-col gap-4">
        {t.rows.map((row) => (
          <div key={row.label} className="flex flex-col gap-x-4 sm:flex-row sm:items-baseline">
            <dt className="font-semibold sm:w-44 sm:shrink-0">{row.label}</dt>
            <dd>{row.items}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
