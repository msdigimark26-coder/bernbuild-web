import type { Metadata } from "next";
import { siteConfig } from "./constants";
import { localePath, type Locale } from "./i18n";

const ogLocales: Record<Locale, string> = { en: "en_IN", ta: "ta_IN" };

/** Title, description, canonical address, language alternates and social cards for one page. */
export function pageMetadata({ lang, title, description, path }: { lang: Locale; title: string; description: string; path: string }): Metadata {
  const url = localePath(lang, path);
  const image = { url: "/opengraph-image", width: 1200, height: 630, alt: siteConfig.name };
  return {
    metadataBase: new URL(siteConfig.url),
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
      languages: { en: localePath("en", path), ta: localePath("ta", path), "x-default": localePath("en", path) },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      type: "website",
      locale: ogLocales[lang],
      alternateLocale: lang === "en" ? ogLocales.ta : ogLocales.en,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
