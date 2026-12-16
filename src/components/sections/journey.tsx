"use client";

import { useLocale } from "@/lib/locale-context";
import { content, type TimelineItem } from "@/lib/content";
import { SectionTitle } from "@/components/section-title";

function Timeline({ label, items }: { label: string; items: TimelineItem[] }) {
  return (
    <div className="flex flex-col gap-7">
      <h3 className="text-[13px] font-semibold tracking-[0.12em] text-accent uppercase">{label}</h3>
      <ul className="flex flex-col gap-7">
        {items.map((item) => (
          <li key={item.title} className="border-s-2 border-tint ps-5">
            <p className="text-sm text-muted">{item.period}</p>
            <p className="font-display text-lg font-bold sm:text-[19px]">{item.title}</p>
            <p className="text-muted">{item.place}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Journey() {
  const { locale } = useLocale();
  const t = content[locale].journey;

  return (
    <section id="parcours" className="border-y border-line bg-surface">
      <div className="container-page py-16 sm:py-22">
        <SectionTitle title={t.title} />
        <div className="mt-10 grid gap-12 md:grid-cols-2">
          <Timeline label={t.educationLabel} items={t.education} />
          <Timeline label={t.experienceLabel} items={t.experience} />
        </div>
      </div>
    </section>
  );
}
