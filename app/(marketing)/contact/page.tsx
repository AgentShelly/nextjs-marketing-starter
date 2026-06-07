import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import InquiryModal from "@/components/InquiryModal";
import { Mail, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with us. We're here to help.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <div className="bg-limestone-100 border-b border-line py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <Breadcrumb
            items={[
              { name: "Home", href: "/" },
              { name: "Contact", href: "/contact" },
            ]}
          />
          <h1 className="font-display text-4xl text-ink-900 font-semibold mt-4">
            Contact Us
          </h1>
          <p className="text-ink-600 mt-2">
            We&apos;re here to help. Reach out any way that works for you.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact info */}
          <div>
            <h2 className="font-display text-2xl text-ink-900 font-semibold mb-8">
              Get in touch
            </h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-emerald-500" />
                </div>
                <div>
                  <h3 className="font-semibold text-ink-900 mb-1">Email</h3>
                  <p className="text-ink-600 text-sm mb-2">
                    We respond within 24 hours
                  </p>
                  <a
                    href="mailto:hello@example.com"
                    className="text-emerald-500 font-semibold hover:text-emerald-700 focus-visible:ring-2 focus-visible:ring-emerald-500 rounded"
                  >
                    hello@example.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-emerald-500" />
                </div>
                <div>
                  <h3 className="font-semibold text-ink-900 mb-1">Hours</h3>
                  <p className="text-ink-600 text-sm">
                    Monday – Friday: 9am – 5pm
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <h3 className="font-display text-xl text-ink-900 font-semibold mb-4">
                Send us a message
              </h3>
              <p className="text-ink-600 mb-4">
                Use our inquiry form to get in touch directly.
              </p>
              <InquiryModal
                trigger={
                  <button className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 text-white font-semibold hover:bg-emerald-700 transition-colors focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2">
                    Open inquiry form
                  </button>
                }
              />
            </div>
          </div>

          {/* FAQ */}
          <div>
            <h2 className="font-display text-2xl text-ink-900 font-semibold mb-8">
              Frequently asked questions
            </h2>
            <div className="space-y-6">
              {[
                {
                  q: "How quickly do you respond?",
                  a: "We aim to respond to all inquiries within 24 hours on business days.",
                },
                {
                  q: "What payment methods do you accept?",
                  a: "We accept all major credit and debit cards via Stripe. Payment is secure and encrypted.",
                },
                {
                  q: "Can I get a refund?",
                  a: "Please contact us directly and we will do our best to accommodate your request.",
                },
                {
                  q: "Do you offer custom plans?",
                  a: "Yes! Reach out via the inquiry form and we can discuss your specific needs.",
                },
              ].map((faq) => (
                <div
                  key={faq.q}
                  className="border-b border-line pb-6 last:border-0"
                >
                  <h3 className="font-semibold text-ink-900 mb-2">{faq.q}</h3>
                  <p className="text-ink-600 text-sm">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
