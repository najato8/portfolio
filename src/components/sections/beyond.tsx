"use client";

import { useState } from "react";
import { Sparkles, Mountain } from "lucide-react";
import { useLocale } from "@/lib/locale-context";
import { content } from "@/lib/content";
import { SectionHeader } from "@/components/section-header";
import { BeyondList } from "@/components/beyond/BeyondList";
import { BeyondDetail } from "@/components/beyond/BeyondDetail";
import { Reveal } from "@/components/motion/Reveal";

export function Beyond() {
  const { locale } = useLocale();
  const t = content[locale].beyond;
  const [activeId, setActiveId] = useState(t.cards[0].id);

  const active = t.cards.find((c) => c.id === activeId) ?? t.cards[0];

  return (
    <section id="beyond" className="py-12 sm:py-16">
      <div className="section-container">
        {/* Header + highlight box */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <SectionHeader index="06" title={t.title} subtitle={t.subtitle} />

          <Reveal
            delay={0.1}
            className="beam-border relative w-full max-w-md shrink-0 overflow-hidden rounded-[24px] border border-border bg-card/60 p-6 backdrop-blur-xl"
          >
            <Mountain className="pointer-events-none absolute -bottom-3 right-2 h-24 w-24 text-[#6C63FF]/10" />
            <div className="flex items-center gap-2.5">
              <Sparkles className="h-5 w-5 text-[#6C63FF]" />
              <h3 className="font-bold text-foreground">{t.highlight.title}</h3>
            </div>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {t.highlight.body}
            </p>
          </Reveal>
        </div>

        {/* Master-detail: stacked titles on the left, full detail + carousel on the right */}
        <Reveal
          delay={0.15}
          className="mt-10 grid gap-5 lg:grid-cols-[minmax(0,280px)_minmax(0,1fr)] lg:items-start lg:gap-6"
        >
          <BeyondList cards={t.cards} activeId={activeId} onSelect={setActiveId} />
          <BeyondDetail card={active} />
        </Reveal>
      </div>
    </section>
  );
}
