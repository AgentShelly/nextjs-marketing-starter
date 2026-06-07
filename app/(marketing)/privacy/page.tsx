import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How we collect, use, and protect your personal data.",
  alternates: { canonical: "/privacy" },
};

const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME ?? "My Site";
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";

export default function PrivacyPage() {
  return (
    <>
      <div className="bg-limestone-100 border-b border-line py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <Breadcrumb
            items={[
              { name: "Home", href: "/" },
              { name: "Privacy Policy", href: "/privacy" },
            ]}
          />
          <h1 className="font-display text-4xl text-ink-900 font-semibold mt-4">
            Privacy Policy
          </h1>
          <p className="text-ink-300 mt-2">Last updated: June 2026</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="prose prose-lg max-w-none prose-headings:font-display prose-headings:font-semibold prose-h2:text-ink-900 prose-h3:text-ink-900 prose-p:text-ink-600 prose-li:text-ink-600 prose-a:text-emerald-500 prose-a:underline hover:prose-a:text-emerald-700">

          <p>
            {SITE_NAME} (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) is committed to protecting
            your personal information. This Privacy Policy explains what data we collect, how we use it,
            and your rights with respect to it. It applies to all visitors who use our website at{" "}
            <a href={SITE_URL}>{SITE_URL}</a>.
          </p>

          <h2>1. Information We Collect</h2>
          <p>We collect personal information only when you provide it to us directly, including:</p>
          <ul>
            <li><strong>Contact information:</strong> name and email address when you use our inquiry form</li>
            <li><strong>Payment information:</strong> processed by Stripe — we never see or store your card details</li>
            <li><strong>Communications:</strong> messages you send us via our contact form or email</li>
          </ul>

          <h2>2. How We Use Your Information</h2>
          <p>We use your information solely to:</p>
          <ul>
            <li>Respond to your inquiries and provide support</li>
            <li>Process payments when applicable</li>
            <li>Comply with legal obligations</li>
          </ul>
          <p>We do not sell, rent, or share your personal data with third parties for marketing purposes.</p>

          <h2>3. Third-Party Services</h2>
          <ul>
            <li><strong>Stripe</strong> — payment processing. <a href="https://stripe.com/privacy" target="_blank" rel="noopener noreferrer">Stripe Privacy Policy</a></li>
            <li><strong>Resend</strong> — transactional email delivery. <a href="https://resend.com/privacy" target="_blank" rel="noopener noreferrer">Resend Privacy Policy</a></li>
            <li><strong>Vercel</strong> — website hosting and anonymous analytics. <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">Vercel Privacy Policy</a></li>
            <li><strong>Cloudinary</strong> — image hosting. <a href="https://cloudinary.com/privacy" target="_blank" rel="noopener noreferrer">Cloudinary Privacy Policy</a></li>
          </ul>

          <h2>4. Cookies</h2>
          <p>
            We use only essential cookies required to operate the website. We use Vercel Analytics for
            anonymous, aggregated traffic statistics — this does not involve personal cookies or cross-site tracking.
          </p>

          <h2>5. Your Rights</h2>
          <p>
            You may have the right to access, correct, delete, or port your personal data. To exercise any
            of these rights, contact us at{" "}
            <a href="mailto:hello@example.com">hello@example.com</a>. We will respond within 30 days.
          </p>

          <h2>6. Data Security</h2>
          <p>
            All data transmitted between your browser and our website is encrypted using HTTPS. Payment
            data is handled exclusively by Stripe using PCI-DSS compliant infrastructure.
          </p>

          <h2>7. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. The date at the top of this page reflects
            the most recent revision.
          </p>

          <h2>8. Contact</h2>
          <p>
            For any privacy-related questions, contact us at{" "}
            <a href="mailto:hello@example.com">hello@example.com</a>.
          </p>
        </div>
      </div>
    </>
  );
}
