import { Tent, Megaphone, Sprout, Puzzle, FileText, ImageIcon } from "lucide-react";
import type { BeyondCard as BeyondCardData } from "@/lib/content";

type IconType = React.ComponentType<{ className?: string }>;

const CARD_ICONS: Record<string, IconType> = {
  "summer-camps": Tent,
  "student-association": Megaphone,
  volunteering: Sprout,
  "creative-community": Puzzle,
};

const ACCENT = "#6C63FF";

export function BeyondCard({ card, artifactsLabel }: { card: BeyondCardData; artifactsLabel: string }) {
  const Icon = CARD_ICONS[card.id] ?? FileText;

  return (
    <article className="group relative flex h-full flex-col rounded-[24px] border border-border bg-card/60 p-6 shadow-sm backdrop-blur-xl transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1.5 hover:border-[#6C63FF]/60 hover:shadow-[0_22px_50px_-16px_rgba(108,99,255,0.45)] motion-reduce:hover:translate-y-0">
      {/* Top row: icon + period */}
      <div className="flex items-start justify-between">
        <span
          className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7C74FF] to-[#6C63FF] text-white shadow-[0_8px_20px_-6px_rgba(108,99,255,0.6)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105 motion-reduce:transform-none"
          style={{ color: "#fff" }}
        >
          <Icon className="h-5 w-5" />
        </span>
        <span className="rounded-full bg-muted/70 px-3 py-1 font-mono text-xs text-muted-foreground">
          {card.period}
        </span>
      </div>

      <h3 className="mt-5 text-lg font-bold tracking-tight text-foreground">{card.title}</h3>
      <p className="mt-1 text-sm font-semibold text-[#6C63FF]" style={{ color: ACCENT }}>
        {card.role}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{card.description}</p>

      {/* Artifacts strip */}
      <div className="mt-5 grid grid-cols-3 gap-2 border-t border-border/70 pt-5">
        <ArtifactThumb />
        <ArtifactThumb />
        <div className="flex flex-col items-center justify-center rounded-xl bg-muted/60 py-2 text-center">
          <span className="text-sm font-bold text-foreground">+{card.artifacts}</span>
          <span className="text-[11px] text-muted-foreground">{artifactsLabel}</span>
        </div>
      </div>

      {/* Skills */}
      <div className="mt-5 flex flex-wrap gap-2">
        {card.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full border border-[#6C63FF]/20 bg-[#6C63FF]/[0.07] px-3 py-1 text-xs font-medium text-foreground/80 transition-colors duration-200 group-hover:border-[#6C63FF]/40 dark:bg-[#6C63FF]/12"
          >
            {skill}
          </span>
        ))}
      </div>
    </article>
  );
}

function ArtifactThumb() {
  return (
    <div className="flex aspect-[4/3] items-center justify-center rounded-xl border border-border/70 bg-gradient-to-br from-[#6C63FF]/10 to-[#6C63FF]/[0.03] text-[#6C63FF]/50">
      <ImageIcon className="h-5 w-5" />
    </div>
  );
}
