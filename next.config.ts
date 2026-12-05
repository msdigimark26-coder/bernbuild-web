import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";
// Only force HTTPS when the public address is HTTPS, so local testing keeps working.
const isHttps = process.env.NEXT_PUBLIC_SITE_URL?.startsWith("https://") ?? false;
const hasAnalytics = Boolean(process.env.NEXT_PUBLIC_GA_ID);

const googleScripts = hasAnalytics ? " https://www.googletagmanager.com" : "";
const googleData = hasAnalytics ? " https://*.google-analytics.com https://*.googletagmanager.com" : "";

// 'unsafe-inline' is needed for Next.js's inline bootstrap scripts on static pages.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}${googleScripts}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data:${googleData}`,
  "font-src 'self'",
  `connect-src 'self' https://formspree.io${isDev ? " ws:" : ""}${googleData}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https://formspree.io",
  "frame-ancestors 'none'",
  ...(isHttps ? ["upgrade-insecure-requests"] : []),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  ...(isHttps ? [{ key: "Strict-Transport-Security", value: "max-age=31536000" }] : []),
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: { root: process.cwd() },
  // Adds SHA-256 integrity hashes to script files so a tampered file is refused by the browser.
  experimental: { sri: { algorithm: "sha256" } },
  // The WalkPlan page was merged into Features; keep old links working.
  async redirects() {
    return [
      { source: "/walkplan", destination: "/features#walkplan", permanent: true },
      { source: "/ta/walkplan", destination: "/ta/features#walkplan", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;
