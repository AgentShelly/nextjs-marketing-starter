import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms and conditions for using our services.",
  alternates: { canonical: "/terms" },
};

const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME ?? "My Site";
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";

export default function TermsPage() {
  return (
    <>
      <div className="bg-limestone-100 border-b border-line py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <Breadcrumb
            items={[
              { name: "Home", href: "/" },
              { name: "Terms of Service", href: "/terms" },
            ]}
          />
          <h1 className="font-display text-4xl text-ink-900 font-semibold mt-4">
            Terms of Service
          </h1>
          <p className="text-ink-300 mt-2">Last updated: June 2026</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="prose prose-lg max-w-none prose-headings:font-display prose-headings:font-semibold prose-h2:text-ink-900 prose-h3:text-ink-900 prose-p:text-ink-600 prose-li:text-ink-600 prose-a:text-emerald-500 prose-a:underline hover:prose-a:text-emerald-700">

          <p>
            These Terms of Service (&ldquo;Terms&rdquo;) govern your use of the {SITE_NAME} website at{" "}
            <a href={SITE_URL}>{SITE_URL}</a>. By using our website, you agree to these Terms in full.
          </p>

          <h2>1. About Us</h2>
          <p>
            {SITE_NAME} operates this website. You can reach us at{" "}
            <a href="mailto:hello@example.com">hello@example.com</a>.
          </p>

          <h2>2. Use of the Website</h2>
          <p>
            You may use this website for lawful purposes only. You must not use this website in any way
            that causes or is likely to cause damage to the website or impairment of its availability.
          </p>

          <h2>3. Payments</h2>
          <p>
            Payments are processed securely through Stripe. All amounts are displayed clearly before
            you complete a purchase.
          </p>

          <h2>4. Intellectual Property</h2>
          <p>
            All content on this website — including text, images, and design — is the property of
            {SITE_NAME} and may not be reproduced without written permission.
          </p>

          <h2>5. Liability</h2>
          <p>
            {SITE_NAME} shall not be liable for any indirect or consequential loss or damage arising
            under or in connection with these Terms.
          </p>

          <h2>6. Changes to These Terms</h2>
          <p>
            We may update these Terms from time to time. The date at the top of this page reflects the
            most recent revision. Continued use of our services constitutes acceptance of the updated Terms.
          </p>

          <h2>7. Contact</h2>
          <p>
            Questions about these Terms? Contact us at{" "}
            <a href="mailto:hello@example.com">hello@example.com</a>.
          </p>
        </div>
      </div>
    </>
  );
}
