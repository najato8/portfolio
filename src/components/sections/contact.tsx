"use client";

import { Download, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { useLocale } from "@/lib/locale-context";
import { content, socials } from "@/lib/content";
import { SectionHeader } from "@/components/section-header";

export function Contact() {
  const { locale } = useLocale();
  const t = content[locale].contact;

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="section-container">
        <SectionHeader index="06" title={t.title} subtitle={t.subtitle} />

        <div className="mt-12 rounded-2xl border border-border bg-card p-8 sm:p-12">
          <a
            href={`mailto:${socials.email}`}
            className="group inline-flex max-w-full items-center gap-3 text-lg sm:text-3xl font-semibold text-foreground transition-colors hover:text-accent"
          >
            <Mail className="h-6 w-6 shrink-0" />
            <span className="min-w-0 [overflow-wrap:anywhere] underline underline-offset-4 decoration-border group-hover:decoration-accent">
              {socials.email}
            </span>
          </a>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`mailto:${socials.email}`}
              className="inline-flex items-center gap-2 rounded-md bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              <Mail className="h-4 w-4" />
              {t.emailLabel}
            </a>
            <a
              href={socials.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-4 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
            >
              <GithubIcon className="h-4 w-4" />
              {t.githubLabel}
            </a>
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-4 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
            >
              <LinkedinIcon className="h-4 w-4" />
              {t.linkedinLabel}
            </a>
            <a
              href={socials.resume}
              download
              className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-4 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
            >
              <Download className="h-4 w-4" />
              {t.resumeLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
