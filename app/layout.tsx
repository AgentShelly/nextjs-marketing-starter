import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Nunito_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { headers } from "next/headers";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com"
  ),
  title: {
    default: "My Site",
    template: "%s | My Site",
  },
  description: "A Next.js 15 marketing site starter template.",
  authors: [{ name: "My Site" }],
  creator: "My Site",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "My Site",
    title: "My Site",
    description: "A Next.js 15 marketing site starter template.",
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "My Site",
    description: "A Next.js 15 marketing site starter template.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0A6E6E",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const headersList = await headers();
  // nonce is set by middleware for CSP
  const _nonce = headersList.get("x-nonce") ?? "";

  return (
    <html lang="en" className={`${cormorant.variable} ${nunitoSans.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
