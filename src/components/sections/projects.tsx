"use client";

import Image from "next/image";
import { useLocale } from "@/lib/locale-context";
import { content, type Project } from "@/lib/content";
import { SectionTitle } from "@/components/section-title";

type Labels = (typeof content)["fr"]["projects"];

function ProjectRow({ project, t }: { project: Project; t: Labels }) {
  const { image } = project;

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface md:flex-row">
      <div className="flex items-center bg-slot p-4 sm:p-6 md:w-[46%] md:shrink-0">
        <div
          className="relative aspect-video w-full overflow-hidden rounded-[10px]"
          style={{ background: image.background ?? "#FFFFFF" }}
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 768px) 480px, 100vw"
            className={image.fit === "contain" ? "object-contain" : "object-cover"}
            style={image.objectPosition ? { objectPosition: image.objectPosition } : undefined}
          />
        </div>
      </div>

      <div className="flex flex-col gap-3 p-5 sm:px-8 sm:py-7">
        <p className="text-xs font-semibold tracking-wide text-accent uppercase sm:text-[13px]">{project.tag}</p>
        <h3 className="font-display text-xl leading-snug font-bold sm:text-[23px]">{project.title}</h3>
        <p className="text-muted">{project.problem}</p>
        <p>
          <strong className="font-semibold">{project.team ? t.didTeamLabel : t.didLabel}</strong> {project.did}
        </p>
        {project.role && (
          <p>
            <strong className="font-semibold">{t.roleLabel}</strong> {project.role}
          </p>
        )}
        <p>
          <strong className="font-semibold">{t.resultLabel}</strong> {project.result}
        </p>
        <ul className="mt-1 flex flex-wrap gap-2 text-[13px]">
          {project.tech.map((item) => (
            <li key={item} className="rounded-md bg-tint px-2.5 py-0.5 text-tint-ink">
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-1 flex gap-6 font-semibold">
          <a href={project.code} className="inline-flex min-h-11 items-center text-accent hover:text-accent-hover">
            {t.codeLabel} →
          </a>
          {project.demo && (
            <a href={project.demo} className="inline-flex min-h-11 items-center text-accent hover:text-accent-hover">
              {t.demoLabel} →
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const { locale } = useLocale();
  const t = content[locale].projects;

  return (
    <section id="projets" className="border-y border-line bg-surface">
      <div className="container-page py-16 sm:py-22">
        <SectionTitle title={t.title} subtitle={t.subtitle} />

        <div className="mt-10 flex flex-col gap-7 sm:mt-12">
          {t.items.map((project) => (
            <ProjectRow key={project.id} project={project} t={t} />
          ))}
        </div>

        <h3 className="mt-14 font-display text-lg font-bold">{t.othersTitle}</h3>
        <ul className="mt-4 divide-y divide-line rounded-xl border border-line">
          {t.others.map((other) => (
            <li
              key={other.name}
              className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 py-4 sm:px-6"
            >
              <p>
                <strong className="font-semibold">{other.name}</strong>{" "}
                <span className="text-muted">— {other.description}</span>
              </p>
              <a href={other.code} className="font-semibold text-accent hover:text-accent-hover">
                {t.codeLabel} →
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
