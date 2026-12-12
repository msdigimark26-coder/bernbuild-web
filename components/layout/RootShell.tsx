import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_Tamil } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Analytics } from "@/components/shared/Analytics";
import { BackToTop } from "@/components/shared/BackToTop";
import { CopyGuard } from "@/components/shared/CopyGuard";
import { FloatingPoweredBy } from "@/components/shared/FloatingPoweredBy";
import { SplashScreen } from "@/components/shared/SplashScreen";
import { getDictionary } from "@/dictionaries";
import { poweredBy, siteConfig } from "@/lib/constants";
import { headScript } from "@/lib/head-scripts";
import { fmt, type Locale } from "@/lib/i18n";
import "@/app/globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
// Only downloaded by browsers that need Tamil glyphs (the font is limited to the Tamil character range).
const tamil = Noto_Sans_Tamil({ subsets: ["tamil"], variable: "--font-tamil", display: "swap", preload: false });

export function rootMetadata(lang: Locale): Metadata {
  const t = getDictionary(lang);
  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: t.meta.siteTitle, template: `%s | ${siteConfig.name}` },
    description: t.meta.description,
    applicationName: siteConfig.name,
  };
}

export const rootViewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#173D32" },
    { media: "(prefers-color-scheme: dark)", color: "#0D2821" },
  ],
};

/**
 * The <html> document for one language. English pages live in app/(en), Tamil pages in app/ta;
 * each has its own root layout that renders this shell.
 */
export function RootShell({ lang, children }: { lang: Locale; children: ReactNode }) {
  const t = getDictionary(lang);
  return (
    <html lang={lang} className={`${inter.variable} ${tamil.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      {/* eslint-disable-next-line @next/next/no-head-element -- App Router root layouts render <head> directly; this shell is used by both. */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: headScript }} />
      </head>
      <body className="font-sans">
        <SplashScreen tagline={t.splash.tagline} poweredBy={fmt(t.poweredBy.template, { name: poweredBy.name })} />
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-button focus:bg-accent focus:px-4 focus:py-3 focus:font-semibold focus:text-primary-dark">
          {t.nav.skip}
        </a>
        <Navbar lang={lang} t={t} />
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <Footer lang={lang} t={t} />
        <FloatingPoweredBy label={t.poweredBy.badge} name={t.poweredBy.badgeName} opensLabel={t.common.opensNewTab} />
        <BackToTop label={t.common.backToTop} />
        <CopyGuard />
        <Analytics />
      </body>
    </html>
  );
}
