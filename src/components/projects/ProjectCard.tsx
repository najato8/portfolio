import { ExternalLink, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/brand-icons";
import type { Project } from "@/lib/content";

const ACCENT = "#6C63FF";

export function ProjectCard({
  project,
  number,
  featured = false,
  liveLabel,
  repoLabel,
}: {
  project: Project;
  number: string;
  featured?: boolean;
  liveLabel: string;
  repoLabel: string;
}) {
  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-border bg-card/60 p-7 shadow-sm backdrop-blur-xl transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1.5 hover:border-[#6C63FF]/60 hover:shadow-[0_22px_50px_-16px_rgba(108,99,255,0.45)] motion-reduce:hover:translate-y-0 sm:p-8 ${
        featured ? "md:col-span-2 lg:flex-row lg:gap-10" : ""
      }`}
    >
      {/* Header block */}
      <div className={featured ? "lg:w-2/5 lg:shrink-0" : ""}>
        <span
          className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7C74FF] to-[#6C63FF] font-mono text-sm font-bold text-white shadow-[0_8px_20px_-6px_rgba(108,99,255,0.6)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105 motion-reduce:transform-none"
        >
          {number}
        </span>

        <h3 className="mt-5 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
          {project.name}
        </h3>
        <p className="mt-1.5 text-sm font-semibold text-[#6C63FF]" style={{ color: ACCENT }}>
          {project.tagline}
        </p>

        {featured && (
          <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
            {project.description}
          </p>
        )}
      </div>

      {/* Body block */}
      <div className={`flex min-w-0 flex-1 flex-col ${featured ? "mt-6 lg:mt-0" : "mt-4"}`}>
        {!featured && (
          <p className="text-[15px] leading-relaxed text-muted-foreground">{project.description}</p>
        )}

        <ul className="mt-5 space-y-2.5">
          {project.highlights.map((h) => (
            <li key={h} className="flex items-start gap-2.5 text-sm text-foreground/85">
              <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[#6C63FF]" />
              <span>{h}</span>
            </li>
          ))}
        </ul>

        {/* Tech chips */}
        <div className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[#6C63FF]/20 bg-[#6C63FF]/[0.07] px-3 py-1 text-xs font-medium text-foreground/80 transition-colors duration-200 group-hover:border-[#6C63FF]/40 dark:bg-[#6C63FF]/12"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        {project.links.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2.5 pt-1">
            {project.links.map((link) => {
              const isRepo = link.label.toLowerCase().includes("github");
              const Icon = isRepo ? GithubIcon : ExternalLink;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-2 text-sm font-medium text-foreground/80 transition-colors hover:border-[#6C63FF]/50 hover:text-[#6C63FF]"
                >
                  <Icon className="h-4 w-4" />
                  {isRepo ? repoLabel : liveLabel}
                </a>
              );
            })}
          </div>
        )}
      </div>
    </article>
  );
}
