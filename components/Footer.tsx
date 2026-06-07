import Link from "next/link";
import { headers } from "next/headers";
import { Instagram, Facebook } from "lucide-react";
import { tr } from "@/lib/translations";

const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME ?? "My Site";

export default async function Footer() {
  const headersList = await headers();
  const locale = headersList.get("x-locale") ?? "en";

  const currentYear = new Date().getFullYear();

  const INFO_LINKS = [
    { href: "/about",   label: tr(locale, "footer.aboutUs") },
    { href: "/blog",    label: tr(locale, "footer.blog") },
    { href: "/contact", label: tr(locale, "footer.contact") },
    { href: "/terms",   label: tr(locale, "footer.terms") },
    { href: "/privacy", label: tr(locale, "footer.privacy") },
  ];

  return (
    <footer className="bg-limestone-900 text-limestone-200" aria-label="Site footer">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Column 1 — Brand */}
          <div>
            <Link href="/" className="inline-block mb-4 w-fit focus-visible:ring-2 focus-visible:ring-gold-400 rounded">
              <span className="font-display text-2xl text-limestone-50 font-semibold">
                {SITE_NAME}
              </span>
            </Link>
            <p className="text-limestone-200 text-sm mb-6 leading-relaxed">
              {tr(locale, "footer.tagline")}
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={tr(locale, "footer.instagram")}
                className="w-10 h-10 rounded-lg bg-limestone-900 border border-limestone-200/20 flex items-center justify-center text-limestone-200 hover:text-gold-400 hover:border-gold-400 transition-colors focus-visible:ring-2 focus-visible:ring-gold-400"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={tr(locale, "footer.facebook")}
                className="w-10 h-10 rounded-lg bg-limestone-900 border border-limestone-200/20 flex items-center justify-center text-limestone-200 hover:text-gold-400 hover:border-gold-400 transition-colors focus-visible:ring-2 focus-visible:ring-gold-400"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2 — Information */}
          <div>
            <h3 className="font-semibold text-limestone-50 mb-4">{tr(locale, "footer.information")}</h3>
            <ul className="space-y-2">
              {INFO_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-limestone-200 hover:text-gold-400 transition-colors focus-visible:ring-2 focus-visible:ring-gold-400 rounded"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Contact */}
          <div>
            <h3 className="font-semibold text-limestone-50 mb-4">Contact</h3>
            <div className="space-y-3 text-sm text-limestone-200">
              <p>
                <a
                  href="mailto:hello@example.com"
                  className="hover:text-gold-400 transition-colors focus-visible:ring-2 focus-visible:ring-gold-400 rounded"
                >
                  hello@example.com
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-limestone-200/20 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-limestone-200/60">
          <p>© {currentYear} {SITE_NAME}. {tr(locale, "footer.rights")}</p>
        </div>
      </div>
    </footer>
  );
}
