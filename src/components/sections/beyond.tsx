"use client";

import { useRef, useState } from "react";
import { LayoutGrid, Crown, Heart, Users, Palette, Sparkles, Mountain } from "lucide-react";
import { useLocale } from "@/lib/locale-context";
import { content } from "@/lib/content";
import { gsap, useGSAP, prefersReducedMotion, EASE } from "@/lib/gsap";
import { SectionHeader } from "@/components/section-header";
import { BeyondCard } from "@/components/beyond/BeyondCard";
import { Stagger } from "@/components/motion/Stagger";
import { Reveal } from "@/components/motion/Reveal";

const FILTER_ICONS = {
  all: LayoutGrid,
  leadership: Crown,
  volunteering: Heart,
  community: Users,
  creative: Palette,
} as const;

export function Beyond() {
  const { locale } = useLocale();
  const t = content[locale].beyond;
  const [active, setActive] = useState<"all" | "leadership" | "volunteering" | "community" | "creative">("all");
  const gridRef = useRef<HTMLDivElement>(null);

  const visible = active === "all" ? t.cards : t.cards.filter((c) => c.category === active);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !gridRef.current) return;
      gsap.fromTo(
        gridRef.current.children,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.45, ease: EASE, stagger: 0.06, overwrite: true },
      );
    },
    { scope: gridRef, dependencies: [active] },
  );

  return (
    <section id="beyond" className="py-20 sm:py-28">
      <div className="section-container">
        {/* Header + highlight box */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <SectionHeader index="06" title={t.title} subtitle={t.subtitle} />

          <Reveal delay={0.1} className="relative w-full max-w-md shrink-0 overflow-hidden rounded-[24px] border border-border bg-card/60 p-6 backdrop-blur-xl">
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

        {/* Filter tabs */}
        <Stagger stagger={0.05} className="mt-10 flex flex-wrap gap-2.5">
          {t.filters.map((f) => {
            const Icon = FILTER_ICONS[f.id];
            const isActive = active === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setActive(f.id)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "border-transparent bg-[#6C63FF] text-white shadow-[0_10px_24px_-10px_rgba(108,99,255,0.8)]"
                    : "border-border bg-card/60 text-muted-foreground hover:border-[#6C63FF]/40 hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
                {f.label}
              </button>
            );
          })}
        </Stagger>

        {/* Cards */}
        <div ref={gridRef} className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((card) => (
            <BeyondCard key={card.id} card={card} artifactsLabel={t.artifactsLabel} />
          ))}
        </div>
      </div>
    </section>
  );
}
