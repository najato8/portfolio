"use client";

import { Mail } from "lucide-react";
import { useLocale } from "@/lib/locale-context";
import { content, socials } from "@/lib/content";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";

export function Contact() {
  const { locale } = useLocale();
  const t = content[locale].contact;
  const outlined =
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-band-line px-6 font-semibold text-white hover:border-white";

  return (
    <footer id="contact" className="bg-band text-white">
      <div className="container-page pt-16 pb-10 sm:pt-22">
        <h2 className="max-w-3xl font-display text-3xl font-extrabold tracking-tight sm:text-[40px] sm:leading-tight">
          {t.title}
        </h2>
        <p className="mt-3 text-base text-band-muted sm:text-lg">{t.subtitle}</p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={`mailto:${socials.email}`}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] bg-white px-6 font-semibold text-band hover:bg-tint"
          >
            <Mail className="size-[18px]" aria-hidden="true" />
            {t.email}
          </a>
          <a href={socials.linkedin} className={outlined}>
            <LinkedinIcon className="size-4" />
            {t.linkedin}
          </a>
          <a href={socials.github} className={outlined}>
            <GithubIcon className="size-4" />
            {t.github}
          </a>
        </div>

        <p className="mt-16 border-t border-band-line pt-6 text-sm text-band-muted">
          © {new Date().getFullYear()} {t.rights}
        </p>
      </div>
    </footer>
  );
}
