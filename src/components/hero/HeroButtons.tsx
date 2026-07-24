"use client";

import { ArrowRight, Code2 } from "lucide-react";

type HeroButtonsProps = {
  journeyLabel: string;
  projectsLabel: string;
};

export function HeroButtons({ journeyLabel, projectsLabel }: HeroButtonsProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href="#about"
        className="group inline-flex items-center gap-2 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition-[transform,box-shadow] duration-200 hover:scale-[1.03] hover:shadow-xl hover:shadow-violet-600/35 active:scale-95 motion-reduce:transform-none focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        {journeyLabel}
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </a>

      <a
        href="#projects"
        className="inline-flex items-center gap-2 rounded-2xl border border-border bg-card/70 px-6 py-3.5 text-sm font-semibold text-foreground backdrop-blur-sm transition-[transform,background-color] duration-200 hover:scale-[1.03] hover:bg-card active:scale-95 motion-reduce:transform-none focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <Code2 className="h-4 w-4 text-accent" />
        {projectsLabel}
      </a>
    </div>
  );
}
