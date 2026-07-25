"use client";

import { Download, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { useLocale } from "@/lib/locale-context";
import { content, socials } from "@/lib/content";
import { SectionHeader } from "@/components/section-header";
import { Reveal } from "@/components/motion/Reveal";

export function Contact() {
  const { locale } = useLocale();
  const t = content[locale].contact;
  const status = content[locale].hero.status;

  return (
    <section id="contact" className="py-12 sm:py-16">
      <div className="section-container">
        <SectionHeader index="06" title={t.title} subtitle={t.subtitle} />

        <Reveal className="beam-border relative mt-12 overflow-hidden rounded-[28px] border border-border bg-card/60 px-6 py-12 text-center shadow-sm backdrop-blur-xl sm:px-14 sm:py-16">
          {/* Decorative layers */}
          <div className="dot-pattern pointer-events-none absolute inset-0" />
          <div className="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-48 w-[36rem] max-w-full rounded-full bg-[radial-gradient(ellipse_at_center,rgba(108,99,255,0.28),transparent_70%)]" />

          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#6C63FF]/20 bg-[#6C63FF]/[0.07] px-4 py-1.5 text-sm font-medium text-[#6C63FF] dark:bg-[#6C63FF]/12">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#6C63FF] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#6C63FF]" />
              </span>
              {status}
            </span>

            <a
              href={`mailto:${socials.email}`}
              className="group mx-auto mt-6 flex max-w-full items-center justify-center text-2xl font-bold tracking-tight sm:text-4xl"
            >
              <span className="text-shimmer min-w-0 [overflow-wrap:anywhere] bg-gradient-to-r from-violet-600 via-indigo-500 to-violet-600 bg-clip-text text-transparent dark:from-violet-400 dark:via-indigo-300 dark:to-violet-400">
                {socials.email}
              </span>
            </a>

            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <a
                href={`mailto:${socials.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition-[transform,box-shadow] duration-200 hover:scale-[1.03] hover:shadow-xl hover:shadow-violet-600/35 active:scale-95 motion-reduce:transform-none"
              >
                <Mail className="h-4 w-4" />
                {t.emailLabel}
              </a>
              <a
                href={socials.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-5 py-2.5 text-sm font-semibold text-foreground/80 transition-colors hover:border-[#6C63FF]/50 hover:text-[#6C63FF]"
              >
                <GithubIcon className="h-4 w-4" />
                {t.githubLabel}
              </a>
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-5 py-2.5 text-sm font-semibold text-foreground/80 transition-colors hover:border-[#6C63FF]/50 hover:text-[#6C63FF]"
              >
                <LinkedinIcon className="h-4 w-4" />
                {t.linkedinLabel}
              </a>
              <a
                href={socials.resume}
                download
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-5 py-2.5 text-sm font-semibold text-foreground/80 transition-colors hover:border-[#6C63FF]/50 hover:text-[#6C63FF]"
              >
                <Download className="h-4 w-4" />
                {t.resumeLabel}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
