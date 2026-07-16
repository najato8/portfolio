"use client";

import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/brand-icons";
import { useLocale } from "@/lib/locale-context";
import { content } from "@/lib/content";
import { SectionHeader } from "@/components/section-header";

export function Projects() {
  const { locale } = useLocale();
  const t = content[locale].projects;

  return (
    <section id="projects" className="py-20 sm:py-28">
      <div className="section-container">
        <SectionHeader index="02" title={t.title} subtitle={t.subtitle} />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {t.items.map((project, index) => {
            const isFeatured = index === 0;
            return (
              <article
                key={project.id}
                className={`group flex flex-col rounded-xl border border-border bg-card p-6 sm:p-7 transition-colors hover:border-foreground/20 ${
                  isFeatured ? "md:col-span-2" : ""
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-semibold tracking-tight">
                      {project.name}
                    </h3>
                    <p className="mt-1 text-sm text-accent">{project.tagline}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    {project.links.map((link) => {
                      const isRepo = link.label.toLowerCase().includes("github");
                      const Icon = isRepo ? GithubIcon : ExternalLink;
                      return (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={link.label}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                        >
                          <Icon className="h-4 w-4" />
                        </a>
                      );
                    })}
                  </div>
                </div>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-foreground/85">
                  {project.description}
                </p>

                <ul className="mt-5 space-y-1.5">
                  {project.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  {project.tech.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-border bg-background px-2 py-1 font-mono text-xs text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
