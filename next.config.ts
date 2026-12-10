import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";
// Only force HTTPS when the public address is HTTPS, so local testing keeps working.
const isHttps = process.env.NEXT_PUBLIC_SITE_URL?.startsWith("https://") ?? false;
const hasAnalytics = Boolean(process.env.NEXT_PUBLIC_GA_ID);

const analyticsScripts = hasAnalytics ? " https://www.googletagmanager.com" : "";
const analyticsData = hasAnalytics ? " https://www.google-analytics.com https://www.googletagmanager.com" : "";
const firebaseConnect = [
  "https://identitytoolkit.googleapis.com",
  "https://securetoken.googleapis.com",
  "https://www.googleapis.com",
  "https://us-central1-buildmetric-cc25e.cloudfunctions.net",
].join(" ");
const firebaseAuthFrame = "https://buildmetric-cc25e.firebaseapp.com";

// 'unsafe-inline' is needed for Next.js's inline bootstrap scripts on static pages.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://apis.google.com${isDev ? " 'unsafe-eval'" : ""}${analyticsScripts}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data:${analyticsData}`,
  "font-src 'self'",
  `connect-src 'self' https://formspree.io ${firebaseConnect}${isDev ? " ws:" : ""}${analyticsData}`,
  `frame-src 'self' ${firebaseAuthFrame} https://accounts.google.com`,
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
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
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
