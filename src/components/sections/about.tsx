"use client";

import { useLocale } from "@/lib/locale-context";
import { content } from "@/lib/content";
import { SectionHeader } from "@/components/section-header";

export function About() {
  const { locale } = useLocale();
  const t = content[locale].about;

  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="section-container">
        <SectionHeader index="01" title={t.title} />
        <div className="mt-10 grid gap-6 sm:gap-8 max-w-3xl">
          {t.paragraphs.map((p, i) => (
            <p key={i} className="text-base sm:text-lg leading-relaxed text-foreground/90">
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
