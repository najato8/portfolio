"use client";

import { Tent, Megaphone, Sprout, Puzzle, FileText, ChevronRight } from "lucide-react";
import type { BeyondCard as BeyondCardData } from "@/lib/content";

type IconType = React.ComponentType<{ className?: string }>;

const CARD_ICONS: Record<string, IconType> = {
  "summer-camps": Tent,
  "student-association": Megaphone,
  volunteering: Sprout,
  "creative-community": Puzzle,
};

export function BeyondList({
  cards,
  activeId,
  onSelect,
}: {
  cards: BeyondCardData[];
  activeId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <ul className="flex flex-col gap-2">
      {cards.map((card) => {
        const Icon = CARD_ICONS[card.id] ?? FileText;
        const isActive = card.id === activeId;
        return (
          <li key={card.id}>
            <button
              type="button"
              onClick={() => onSelect(card.id)}
              aria-current={isActive}
              className={`group relative flex w-full items-center gap-3.5 rounded-2xl border px-4 py-3.5 text-left transition-all duration-300 ${
                isActive
                  ? "border-transparent bg-gradient-to-r from-[#6C63FF] to-[#7C74FF] text-white shadow-[0_14px_30px_-12px_rgba(108,99,255,0.65)]"
                  : "border-border bg-card/60 text-foreground/80 hover:border-[#6C63FF]/40 hover:bg-[#6C63FF]/[0.05] hover:text-foreground"
              }`}
            >
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-[#6C63FF]/10 text-[#6C63FF] dark:bg-[#6C63FF]/15"
                }`}
              >
                <Icon className="h-[18px] w-[18px]" />
              </span>

              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-bold tracking-tight">
                  {card.title}
                </span>
                <span
                  className={`block truncate text-xs ${
                    isActive ? "text-white/80" : "text-muted-foreground"
                  }`}
                >
                  {card.period}
                </span>
              </span>

              <ChevronRight
                className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                  isActive ? "translate-x-0.5 text-white" : "text-muted-foreground/50 group-hover:translate-x-0.5"
                }`}
              />
            </button>
          </li>
        );
      })}
    </ul>
  );
}
