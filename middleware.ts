import { NextRequest, NextResponse } from "next/server";

// All supported locales — keep in sync with lib/i18n.ts
const locales = ["en", "es", "fr", "de", "pt", "zh", "ja", "ko"];
const defaultLocale = "en";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Generate CSP nonce using Web Crypto (Edge Runtime compatible)
  const nonceBytes = crypto.getRandomValues(new Uint8Array(16));
  const nonce = btoa(String.fromCharCode(...nonceBytes));

  // Skip static files and API routes
  const isStaticFile =
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/img") ||
    pathname.includes(".") ||
    pathname === "/robots.txt" ||
    pathname === "/llms.txt" ||
    pathname === "/sitemap.xml";

  // Build CSP header
  const csp = [
    `default-src 'self'`,
    `script-src 'self' 'nonce-${nonce}' https://js.stripe.com https://challenges.cloudflare.com`,
    `style-src 'self' 'unsafe-inline'`,
    `img-src 'self' data: blob: https: http:`,
    `font-src 'self' https://fonts.gstatic.com`,
    `connect-src 'self' https://api.stripe.com https://challenges.cloudflare.com https://api.resend.com`,
    `frame-src https://js.stripe.com https://challenges.cloudflare.com https://www.youtube-nocookie.com`,
    `frame-ancestors 'none'`,
    `object-src 'none'`,
    `base-uri 'self'`,
    `form-action 'self'`,
  ].join("; ");

  // Detect locale from URL for server components
  const detectedLocale =
    locales.find(
      (l) => l !== defaultLocale && (pathname.startsWith(`/${l}/`) || pathname === `/${l}`)
    ) ?? defaultLocale;

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("x-pathname", pathname);
  requestHeaders.set("x-locale", detectedLocale);

  if (isStaticFile) {
    const response = NextResponse.next({ request: { headers: requestHeaders } });
    response.headers.set("Content-Security-Policy", csp);
    return response;
  }

  // If a locale prefix is present but no translated pages exist yet,
  // strip the prefix and serve the English version instead of 404ing.
  const matchedLocale = locales.find(
    (locale) =>
      locale !== defaultLocale &&
      (pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`)
  );

  if (matchedLocale) {
    const strippedPath =
      pathname === `/${matchedLocale}`
        ? "/"
        : pathname.slice(`/${matchedLocale}`.length);

    const newUrl = request.nextUrl.clone();
    newUrl.pathname = strippedPath;
    // Preserve the locale in a cookie so the switcher stays selected
    const response = NextResponse.rewrite(newUrl, { request: { headers: requestHeaders } });
    response.headers.set("Content-Security-Policy", csp);
    response.cookies.set("NEXT_LOCALE", matchedLocale, { path: "/", sameSite: "lax" });
    return response;
  }

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set("Content-Security-Policy", csp);
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
