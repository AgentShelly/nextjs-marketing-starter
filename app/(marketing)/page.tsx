import type { Metadata } from "next";
import Link from "next/link";
import InquiryModal from "@/components/InquiryModal";

export const metadata: Metadata = {
  title: "My Site — Welcome",
  description: "A Next.js 15 marketing site starter template with blog, contact, Stripe, and more.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center bg-emerald-700 px-4">
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-gold-400 font-semibold tracking-widest uppercase text-sm mb-4">
            Welcome
          </p>
          <h1 className="font-display text-5xl md:text-7xl text-limestone-50 font-semibold leading-tight mb-6">
            Build something{" "}
            <em className="text-gold-400 not-italic">great</em>
          </h1>
          <p className="text-limestone-100 text-xl md:text-2xl mb-10 max-w-2xl mx-auto">
            A production-ready Next.js 15 marketing starter with blog, contact
            form, Stripe checkout, i18n, and a full design system.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/about"
              className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-gold-500 text-white font-semibold text-lg hover:bg-gold-600 transition-colors focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 focus-visible:ring-offset-emerald-700"
            >
              Learn more
            </Link>
            <InquiryModal
              trigger={
                <button className="inline-flex items-center justify-center px-8 py-4 rounded-xl border-2 border-limestone-50 text-limestone-50 font-semibold text-lg hover:bg-limestone-50 hover:text-ink-900 transition-colors focus-visible:ring-2 focus-visible:ring-limestone-50 focus-visible:ring-offset-2 focus-visible:ring-offset-emerald-700">
                  Get in touch
                </button>
              }
            />
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-limestone-50 to-transparent" />
      </section>
    </>
  );
}
