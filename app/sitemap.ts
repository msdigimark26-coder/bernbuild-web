import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/constants";
import { localePath, locales } from "@/lib/i18n";

const paths = ["/", "/features", "/calculators", "/pricing", "/about", "/contact", "/privacy", "/terms", "/content-rights"];

/** Lists available localized routes and their language alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${siteConfig.url}${path === "/" ? "" : path}`;
  return paths.flatMap((path) => {
    const availableLocales = path === "/privacy" ? (["en"] as const) : locales;
    return availableLocales.map((lang) => ({
      url: url(localePath(lang, path)),
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.7,
      alternates: {
        languages:
          path === "/privacy"
            ? { en: url(localePath("en", path)) }
            : { en: url(localePath("en", path)), ta: url(localePath("ta", path)) },
      },
    }));
  });
}
