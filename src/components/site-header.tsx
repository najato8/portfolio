"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useLocale } from "@/lib/locale-context";
import { content, socials } from "@/lib/content";
import { LocaleToggle } from "@/components/locale-toggle";

export function SiteHeader() {
  const { locale } = useLocale();
  const t = content[locale].nav;
  const [open, setOpen] = useState(false);

  const links = [
    { href: "#projets", label: t.projects },
    { href: "#competences", label: t.skills },
    { href: "#parcours", label: t.journey },
    { href: "#engagement", label: t.engagement },
    { href: "#contact", label: t.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur">
      <div className="container-page flex items-center justify-between gap-4 py-3">
        <a href="#top" className="font-display text-lg font-extrabold text-ink sm:text-xl">
          Najat O. O.
        </a>

        <nav aria-label="Navigation" className="hidden items-center gap-7 text-[15px] font-medium md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-ink hover:text-accent">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LocaleToggle />
          <a
            href={socials.resume[locale]}
            className="ms-2 hidden min-h-10 items-center rounded-lg border-[1.5px] border-accent px-4 text-sm font-semibold text-accent hover:bg-tint sm:inline-flex"
          >
            {t.cv}
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.closeMenu : t.openMenu}
            className="inline-flex size-11 items-center justify-center rounded-lg border border-line text-ink md:hidden"
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Navigation" className="border-t border-line md:hidden">
          <ul className="container-page flex flex-col py-2">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-12 items-center font-medium text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href={socials.resume[locale]} className="flex min-h-12 items-center font-semibold text-accent">
                {t.cv}
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
