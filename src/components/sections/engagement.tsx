"use client";

import { useLocale } from "@/lib/locale-context";
import { content } from "@/lib/content";
import { SectionTitle } from "@/components/section-title";

export function Engagement() {
  const { locale } = useLocale();
  const t = content[locale].engagement;

  return (
    <section id="engagement" className="container-page py-16 sm:py-22">
      <SectionTitle title={t.title} subtitle={t.subtitle} />
      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {t.items.map((item) => (
          <li key={item.title} className="rounded-xl border border-line bg-surface px-5 py-5">
            <p className="text-sm text-muted">{item.period}</p>
            <p className="mt-1 font-bold">{item.title}</p>
            <p className="mt-1.5 text-[15px] text-muted">{item.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
