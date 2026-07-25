"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useLocale } from "@/lib/locale-context";
import { content } from "@/lib/content";
import { ThemeToggle } from "@/components/theme-toggle";
import { LocaleToggle } from "@/components/locale-toggle";

const SECTIONS = ["about", "projects", "skills", "experience", "education", "beyond", "contact"] as const;

export function Nav() {
  const { locale } = useLocale();
  const t = content[locale].nav;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors ${
        scrolled
          ? "border-b border-border bg-background/80 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <div className="section-container flex h-16 items-center justify-between gap-4">
        <a
          href="#top"
          className="flex items-center gap-2 font-mono text-sm font-semibold tracking-tight text-foreground"
        >
          <Image src="/logo-mark.png" alt="" width={24} height={24} className="h-6 w-6" priority />
          najat<span className="text-accent">.</span>ouhmou
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm">
          {SECTIONS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {t[id]}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <LocaleToggle />
          <ThemeToggle />
        </div>

        <button
          type="button"
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-card"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="section-container flex flex-col gap-1 py-3">
            {SECTIONS.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className="rounded px-2 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                {t[id]}
              </a>
            ))}
            <div className="mt-2 flex items-center gap-2 px-2">
              <LocaleToggle />
              <ThemeToggle />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
