/**
 * i18n configuration.
 *
 * Supported locales: en (default), es, fr, de, pt, zh, ja, ko
 * Default locale: en (served at root, no prefix)
 * Others: /es/..., /fr/..., /de/..., /pt/..., /zh/..., /ja/..., /ko/...
 *
 * Non-English locales are wired up for routing but currently fall back
 * to English content. Translated pages are added per-locale as content
 * is ready.
 */

export const locales = ["en", "es", "fr", "de", "pt", "zh", "ja", "ko"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export function isValidLocale(locale: string): locale is Locale {
  return locales.includes(locale as Locale);
}

export function getLocaleName(locale: Locale): string {
  const names: Record<Locale, string> = {
    en: "English",
    es: "Español",
    fr: "Français",
    de: "Deutsch",
    pt: "Português",
    zh: "中文",
    ja: "日本語",
    ko: "한국어",
  };
  return names[locale];
}

export function buildLocalePath(path: string, locale: Locale): string {
  if (locale === defaultLocale) return path;
  return `/${locale}${path}`;
}

export function stripLocalePath(path: string): string {
  for (const locale of locales) {
    if (locale === defaultLocale) continue;
    if (path.startsWith(`/${locale}/`)) {
      return path.slice(`/${locale}`.length);
    }
    if (path === `/${locale}`) {
      return "/";
    }
  }
  return path;
}
