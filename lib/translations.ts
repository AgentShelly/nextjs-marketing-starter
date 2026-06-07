/**
 * UI translation strings for all supported locales.
 * Add new keys to the `en` object first, then fill in other locales.
 */

const t = {
  en: {
    // ── Navigation ──────────────────────────────────────────────────────────
    "nav.home":    "Home",
    "nav.about":   "About",
    "nav.blog":    "Blog",
    "nav.contact": "Contact",
    "nav.inquire": "Inquire",
    "nav.home.aria": "My Site — Home",

    // ── Footer ───────────────────────────────────────────────────────────────
    "footer.tagline":     "A Next.js 15 marketing starter template.",
    "footer.information": "Information",
    "footer.aboutUs":     "About Us",
    "footer.blog":        "Blog",
    "footer.contact":     "Contact",
    "footer.terms":       "Terms of Service",
    "footer.privacy":     "Privacy Policy",
    "footer.rights":      "All rights reserved.",
    "footer.instagram":   "Follow us on Instagram",
    "footer.facebook":    "Follow us on Facebook",
  },

  es: {
    "nav.home":    "Inicio",
    "nav.about":   "Nosotros",
    "nav.blog":    "Blog",
    "nav.contact": "Contacto",
    "nav.inquire": "Consultar",
    "nav.home.aria": "My Site — Inicio",

    "footer.tagline":     "Una plantilla de inicio de marketing con Next.js 15.",
    "footer.information": "Información",
    "footer.aboutUs":     "Nosotros",
    "footer.blog":        "Blog",
    "footer.contact":     "Contacto",
    "footer.terms":       "Términos de servicio",
    "footer.privacy":     "Política de privacidad",
    "footer.rights":      "Todos los derechos reservados.",
    "footer.instagram":   "Síguenos en Instagram",
    "footer.facebook":    "Síguenos en Facebook",
  },
} as const;

export type TranslationKey = keyof typeof t.en;
export type Translations = typeof t.en;

export function tr(locale: string, key: TranslationKey): string {
  const lang = locale as keyof typeof t;
  const dict = (t[lang] ?? t.en) as Record<string, string>;
  return dict[key] ?? (t.en as Record<string, string>)[key] ?? key;
}

export default t;
