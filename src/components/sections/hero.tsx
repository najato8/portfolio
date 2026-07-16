"use client";

import { ArrowRight, Download, MapPin } from "lucide-react";
import { useLocale } from "@/lib/locale-context";
import { content, socials } from "@/lib/content";

export function Hero() {
  const { locale } = useLocale();
  const t = content[locale].hero;

  return (
    <section id="top" className="relative pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-gradient-to-b from-accent/5 via-transparent to-transparent"
      />
      <div className="section-container">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          <span className="text-muted-foreground">{t.status}</span>
        </div>

        <p className="mt-8 text-lg text-muted-foreground">{t.greeting}</p>
        <h1 className="mt-2 text-4xl sm:text-6xl font-bold tracking-tight leading-[1.05]">
          {t.name}
        </h1>
        <p className="mt-4 text-lg sm:text-2xl text-muted-foreground">{t.role}</p>
        <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed">{t.pitch}</p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-md bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {t.ctaProjects}
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {t.ctaContact}
          </a>
          <a
            href={socials.resume}
            download
            className="inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Download className="h-4 w-4" />
            {t.ctaResume}
          </a>
        </div>

        <p className="mt-10 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin className="h-3.5 w-3.5" />
          {t.location}
        </p>
      </div>
    </section>
  );
}
