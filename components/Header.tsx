import Link from "next/link";
import { headers } from "next/headers";
import MobileNav from "./MobileNav";
import InquiryModal from "./InquiryModal";
import { tr } from "@/lib/translations";

const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME ?? "My Site";

export default async function Header() {
  const headersList = await headers();
  const pathname = headersList.get("x-pathname") ?? "/";
  const locale = headersList.get("x-locale") ?? "en";

  const NAV_LINKS = [
    { href: "/about",   label: tr(locale, "nav.about") },
    { href: "/blog",    label: tr(locale, "nav.blog") },
    { href: "/contact", label: tr(locale, "nav.contact") },
  ];

  return (
    <header className="sticky top-0 z-40 bg-limestone-50/95 backdrop-blur-sm border-b border-line">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between gap-6">
        {/* Logo / Site name */}
        <Link
          href="/"
          className="flex items-center focus-visible:ring-2 focus-visible:ring-emerald-500 rounded"
          aria-label={tr(locale, "nav.home.aria")}
        >
          <span className="font-display text-2xl text-ink-900 font-semibold">
            {SITE_NAME}
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const isActive =
              pathname === link.href || pathname.startsWith(link.href + "/");
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                  isActive
                    ? "text-emerald-500 bg-emerald-50"
                    : "text-ink-600 hover:text-ink-900 hover:bg-limestone-100"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          <InquiryModal
            trigger={
              <button className="hidden md:inline-flex items-center px-4 py-2 rounded-xl bg-emerald-500 text-white text-sm font-semibold hover:bg-emerald-700 transition-colors focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2">
                {tr(locale, "nav.inquire")}
              </button>
            }
          />

          {/* Mobile hamburger */}
          <MobileNav links={NAV_LINKS} />
        </div>
      </div>
    </header>
  );
}
