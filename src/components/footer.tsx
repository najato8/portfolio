"use client";

import { useLocale } from "@/lib/locale-context";
import { content, socials } from "@/lib/content";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";

export function Footer() {
  const { locale } = useLocale();
  const t = content[locale].footer;
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-border">
      <div className="section-container flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
        <p className="text-xs text-muted-foreground">
          © {year} Najat Oudaoud Ouhmou. {t.rights}
        </p>
        <div className="flex items-center gap-4">
          <a
            href={`mailto:${socials.email}`}
            aria-label="Email"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={socials.github}
            aria-label="GitHub"
            target="_blank"
            rel="noreferrer"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            <GithubIcon className="h-4 w-4" />
          </a>
          <a
            href={socials.linkedin}
            aria-label="LinkedIn"
            target="_blank"
            rel="noreferrer"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            <LinkedinIcon className="h-4 w-4" />
          </a>
        </div>
        <p className="text-xs text-muted-foreground">{t.made}</p>
      </div>
    </footer>
  );
}
