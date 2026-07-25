"use client";

import { useLocale } from "@/lib/locale-context";
import { content } from "@/lib/content";
import { SectionHeader } from "@/components/section-header";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Stagger } from "@/components/motion/Stagger";

export function Projects() {
  const { locale } = useLocale();
  const t = content[locale].projects;

  return (
    <section id="projects" className="py-12 sm:py-16">
      <div className="section-container">
        <SectionHeader index="02" title={t.title} subtitle={t.subtitle} />

        <Stagger className="mt-12 grid gap-6 sm:gap-8 md:grid-cols-2">
          {t.items.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              number={String(index + 1).padStart(2, "0")}
              featured={index === 0}
              liveLabel={t.liveLabel}
              repoLabel={t.repoLabel}
            />
          ))}
        </Stagger>
      </div>
    </section>
  );
}
