"use client";

import { useRef } from "react";
import { Mail, FileText } from "lucide-react";
import { useLocale } from "@/lib/locale-context";
import { content, socials } from "@/lib/content";
import { gsap, useGSAP, prefersReducedMotion, EASE } from "@/lib/gsap";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { HeroAvatar } from "./HeroAvatar";
import { HeroButtons } from "./HeroButtons";

export function Hero() {
  const { locale } = useLocale();
  const t = content[locale].hero;
  const textColRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !textColRef.current) return;
      gsap.from(textColRef.current.children, {
        opacity: 0,
        y: 20,
        duration: 0.6,
        ease: EASE,
        stagger: 0.09,
        delay: 0.05,
      });
    },
    { scope: textColRef },
  );

  const socialLinks = [
    { href: socials.github, label: t.social.github, Icon: GithubIcon, external: true },
    { href: socials.linkedin, label: t.social.linkedin, Icon: LinkedinIcon, external: true },
    { href: `mailto:${socials.email}`, label: t.social.email, Icon: Mail, external: false },
    { href: socials.resume, label: t.social.resume, Icon: FileText, external: false },
  ];

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-20 lg:pt-44"
    >
      <div className="section-container">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.25fr)] lg:gap-12">
          {/* Left: text column */}
          <div ref={textColRef} className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-200/70 bg-violet-50/80 px-3.5 py-1.5 text-sm font-medium text-violet-700 backdrop-blur-sm dark:border-violet-500/20 dark:bg-violet-500/10 dark:text-violet-300">
              {t.badge}
            </span>

            <h1 className="mt-7 text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
              <span className="block text-foreground">{t.headlineTop}</span>
              <span className="text-shimmer block bg-gradient-to-r from-violet-600 via-indigo-500 to-violet-600 bg-clip-text text-transparent dark:from-violet-400 dark:via-indigo-300 dark:to-violet-400">
                {t.headlineBottom}
              </span>
            </h1>

            <p className="mt-6 text-lg font-medium text-foreground/80 sm:text-xl">{t.tagline}</p>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground">
              {t.description}
            </p>

            <div className="mt-10">
              <HeroButtons journeyLabel={t.ctaJourney} projectsLabel={t.ctaProjects} />
            </div>

            {/* Social icons */}
            <div className="mt-10 flex items-center gap-3">
              {socialLinks.map(({ href, label, Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  {...(label === t.social.resume ? { download: true } : {})}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card/70 text-muted-foreground shadow-sm backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-600 dark:hover:border-violet-500/40 dark:hover:text-violet-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>

          {/* Right: avatar column */}
          <div>
            <HeroAvatar cards={t.cards} alt={t.avatarAlt} />
          </div>
        </div>
      </div>
    </section>
  );
}
