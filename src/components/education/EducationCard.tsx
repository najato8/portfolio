import { Award, Landmark, Laptop, BrainCircuit, MapPin, Sparkles } from "lucide-react";
import type { EducationItem } from "@/lib/content";

type IconType = React.ComponentType<{ className?: string }>;

const ICONS: Record<EducationItem["icon"], IconType> = {
  bac: Award,
  faculty: Landmark,
  est: Laptop,
  ensiasd: BrainCircuit,
};

export function EducationCard({ item }: { item: EducationItem }) {
  const Icon = ICONS[item.icon];

  return (
    <div className="relative flex flex-col">
      {/* Timeline node + connector */}
      <div className="relative mb-7 hidden h-9 sm:block">
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-t border-dashed border-[#6C63FF]/30" />
        <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#6C63FF] bg-background font-mono text-xs font-bold text-[#6C63FF] shadow-[0_6px_16px_-6px_rgba(108,99,255,0.7)]">
          {item.number}
        </div>
        <div className="absolute left-1/2 top-full h-5 -translate-x-1/2 border-l border-dashed border-[#6C63FF]/30" />
      </div>

      <article className="group relative flex h-full flex-col rounded-[24px] border border-border bg-card/60 p-6 shadow-sm backdrop-blur-xl transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1.5 hover:border-[#6C63FF]/60 hover:shadow-[0_22px_50px_-16px_rgba(108,99,255,0.45)] motion-reduce:hover:translate-y-0">
        {/* Period + icon */}
        <div className="flex items-start justify-between gap-3">
          <span className="rounded-full bg-[#6C63FF]/10 px-3 py-1 font-mono text-xs font-medium text-[#6C63FF]">
            {item.period}
          </span>
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#6C63FF]/10 text-[#6C63FF] ring-1 ring-inset ring-[#6C63FF]/15 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105 motion-reduce:transform-none dark:bg-[#6C63FF]/15">
            <Icon className="h-5 w-5" />
          </span>
        </div>

        <h3 className="mt-5 text-lg font-bold leading-tight tracking-tight text-foreground">
          {item.school}
        </h3>
        {item.degree && <p className="mt-1 text-sm font-semibold text-[#6C63FF]">{item.degree}</p>}
        <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#6C63FF]/70" />
          {item.location}
        </p>

        <span className="mt-4 h-0.5 w-8 rounded-full bg-[#6C63FF]/40" />

        {/* Focus block */}
        <div className="mt-4">
          <div className="flex items-center gap-1.5 text-sm font-semibold text-[#6C63FF]">
            <Sparkles className="h-4 w-4" />
            {item.focusLabel}
          </div>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.focusBody}</p>
        </div>

        {/* Single detail line */}
        {item.detail && (
          <div className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              {item.detail.label}
            </p>
            <p className="mt-1 text-sm font-semibold text-[#6C63FF]">{item.detail.value}</p>
          </div>
        )}

        {/* Bulleted highlights */}
        {item.bullets && (
          <div className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              {item.bullets.label}
            </p>
            <ul className="mt-2 space-y-2">
              {item.bullets.items.map((b) => (
                <li key={b} className="flex items-start gap-2 text-sm text-foreground/85">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6C63FF]" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Chips */}
        {item.tags && (
          <div className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              {item.tags.label}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {item.tags.items.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#6C63FF]/20 bg-[#6C63FF]/[0.07] px-3 py-1 text-xs font-medium text-foreground/80 dark:bg-[#6C63FF]/12"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  );
}
