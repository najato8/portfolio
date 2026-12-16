"use client";

import { useLocale, type Locale } from "@/lib/locale-context";
import { content } from "@/lib/content";

const LOCALES: Locale[] = ["fr", "en"];

export function LocaleToggle() {
  const { locale, setLocale } = useLocale();

  return (
    <div role="group" aria-label={content[locale].nav.languageLabel} className="flex items-center text-sm">
      {LOCALES.map((l, i) => {
        const active = l === locale;
        return (
          <span key={l} className="flex items-center">
            {i > 0 && (
              <span aria-hidden="true" className="text-muted">
                |
              </span>
            )}
            <button
              type="button"
              onClick={() => setLocale(l)}
              aria-pressed={active}
              lang={l}
              className={`inline-flex min-h-11 min-w-10 items-center justify-center rounded-md uppercase focus-visible:outline-2 focus-visible:outline-accent ${
                active ? "font-semibold text-ink" : "text-muted hover:text-ink"
              }`}
            >
              {l}
            </button>
          </span>
        );
      })}
    </div>
  );
}
