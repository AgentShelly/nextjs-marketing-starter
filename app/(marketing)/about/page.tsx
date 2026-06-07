import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import InquiryModal from "@/components/InquiryModal";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about who we are, what we do, and why we do it.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    title: "Quality first",
    description:
      "We hold everything we build to the highest standard. If we wouldn't use it ourselves, we don't ship it.",
  },
  {
    title: "Customer focus",
    description:
      "Our customers are at the center of every decision. We listen, iterate, and deliver what matters.",
  },
  {
    title: "Transparency",
    description:
      "No hidden fees, no surprises. We communicate openly and honestly at every step.",
  },
  {
    title: "Continuous improvement",
    description:
      "We are never done. We keep learning, improving, and pushing the boundaries of what's possible.",
  },
];

export default function AboutPage() {
  return (
    <>
      <div className="bg-limestone-100 border-b border-line py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <Breadcrumb
            items={[
              { name: "Home", href: "/" },
              { name: "About", href: "/about" },
            ]}
          />
          <h1 className="font-display text-4xl text-ink-900 font-semibold mt-4">
            About Us
          </h1>
        </div>
      </div>

      {/* Story */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-emerald-500 font-semibold text-sm uppercase tracking-widest mb-2">
              Our Story
            </p>
            <h2 className="font-display text-4xl text-ink-900 font-semibold mb-6">
              Building something worth using
            </h2>
            <div className="text-ink-600 space-y-4">
              <p>
                We started with a simple question: why is it so hard to launch a
                marketing site that looks great, performs well, and is a joy to
                maintain?
              </p>
              <p>
                This starter is our answer. It combines everything we&apos;ve learned
                building production sites — a design system, a blog engine, contact
                forms, Stripe checkout, i18n, and a solid CI pipeline — into one
                clean, opinionated template.
              </p>
              <p>
                Fork it, make it yours, and ship something great.
              </p>
            </div>
          </div>
          <div className="relative aspect-square rounded-3xl overflow-hidden bg-emerald-50 flex items-center justify-center">
            <span className="font-display text-8xl text-emerald-500 font-semibold">:)</span>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-limestone-100 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-emerald-500 font-semibold text-sm uppercase tracking-widest mb-2">
              What we stand for
            </p>
            <h2 className="font-display text-4xl text-ink-900 font-semibold">
              Our values
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-2xl bg-white p-8 border border-line"
              >
                <h3 className="font-display text-xl text-ink-900 font-semibold mb-3">
                  {value.title}
                </h3>
                <p className="text-ink-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-emerald-700 py-16 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display text-3xl text-limestone-50 font-semibold mb-4">
            Ready to get started?
          </h2>
          <p className="text-limestone-200 mb-8">
            Reach out — we&apos;d love to chat.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/blog"
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-gold-500 text-white font-semibold hover:bg-gold-600 transition-colors focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 focus-visible:ring-offset-emerald-700"
            >
              Read the blog
            </Link>
            <InquiryModal
              trigger={
                <button className="inline-flex items-center justify-center px-6 py-3 rounded-xl border-2 border-limestone-50 text-limestone-50 font-semibold hover:bg-limestone-50 hover:text-ink-900 transition-colors focus-visible:ring-2 focus-visible:ring-limestone-50 focus-visible:ring-offset-2 focus-visible:ring-offset-emerald-700">
                  Get in touch
                </button>
              }
            />
          </div>
        </div>
      </section>
    </>
  );
}
