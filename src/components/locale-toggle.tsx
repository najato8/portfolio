"use client";

import { useLocale, type Locale } from "@/lib/locale-context";
import { content } from "@/lib/content";

const LOCALES: Locale[] = ["fr", "en"];

export function LocaleToggle() {
  const { locale, setLocale } = useLocale();
  const label = content[locale].localeToggle.label;

  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex h-9 items-center rounded-md border border-border bg-card p-0.5 text-xs font-medium"
    >
      {LOCALES.map((l) => {
        const active = l === locale;
        return (
          <button
            key={l}
            type="button"
            onClick={() => setLocale(l)}
            aria-pressed={active}
            className={`inline-flex h-8 min-w-8 items-center justify-center rounded px-2 uppercase transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              active
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {l}
          </button>
        );
      })}
    </div>
  );
}
