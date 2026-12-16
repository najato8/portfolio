"use client";

import Image from "next/image";
import { ArrowDown, Download } from "lucide-react";
import { useLocale } from "@/lib/locale-context";
import { content, socials } from "@/lib/content";

export function Hero() {
  const { locale } = useLocale();
  const t = content[locale].hero;

  return (
    <section
      id="top"
      className="container-page grid items-center gap-10 pt-10 pb-16 md:grid-cols-[minmax(0,1fr)_auto] md:gap-14 md:pt-20 md:pb-24"
    >
      <div className="order-2 flex flex-col items-start gap-5 md:order-1">
        <p className="inline-flex items-center gap-2 rounded-full bg-available px-3.5 py-1.5 text-sm font-semibold text-available-ink">
          <span className="size-2 rounded-full bg-available-dot" aria-hidden="true" />
          <span className="sm:hidden">{t.availabilityShort}</span>
          <span className="hidden sm:inline">{t.availability}</span>
        </p>

        <h1 className="font-display text-[40px] leading-[1.08] font-extrabold tracking-tight sm:text-[56px] sm:leading-[1.05]">
          Najat
          <br />
          Oudaoud Ouhmou
        </h1>

        <p className="text-[13px] font-semibold tracking-[0.13em] text-accent uppercase sm:text-sm">{t.role}</p>

        <p className="max-w-[32rem] text-lg leading-relaxed sm:text-[21px]">{t.tagline}</p>

        <p className="text-[13px] tracking-wide text-muted uppercase sm:text-sm">{t.tools}</p>

        <div className="mt-2 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <a
            href="#projets"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] bg-accent px-6 font-semibold text-white hover:bg-accent-hover"
          >
            {t.ctaProjects}
            <ArrowDown className="size-[18px]" aria-hidden="true" />
          </a>
          <a
            href={socials.resume[locale]}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-line bg-surface px-6 font-semibold text-ink hover:border-accent"
          >
            <Download className="size-[18px]" aria-hidden="true" />
            {t.ctaCv}
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
          <a href={socials.github} className="hover:text-accent">
            GitHub
          </a>
          <a href={socials.linkedin} className="hover:text-accent">
            LinkedIn
          </a>
          <a href={`mailto:${socials.email}`} className="hover:text-accent">
            E-mail
          </a>
          <span>{t.location}</span>
        </div>
      </div>

      <div className="order-1 flex justify-center md:order-2">
        <div className="relative size-[200px] overflow-hidden rounded-full border-8 border-accent bg-tint sm:size-[340px] sm:border-[12px] lg:size-[400px]">
          <Image
            src="/najat-portrait.jpg"
            alt={t.photoAlt}
            fill
            priority
            sizes="(min-width: 1024px) 400px, (min-width: 640px) 340px, 200px"
            className="object-cover object-[50%_40%]"
          />
        </div>
      </div>
    </section>
  );
}
