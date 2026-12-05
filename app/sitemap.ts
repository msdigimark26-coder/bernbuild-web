import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/constants";
import { localePath, locales } from "@/lib/i18n";

const paths = ["/", "/features", "/calculators", "/pricing", "/about", "/contact", "/privacy", "/terms", "/content-rights"];

/** Every page in English and Tamil, each listing the other as its language alternate. */
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${siteConfig.url}${path === "/" ? "" : path}`;
  return paths.flatMap((path) =>
    locales.map((lang) => ({
      url: url(localePath(lang, path)),
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.7,
      alternates: { languages: { en: url(localePath("en", path)), ta: url(localePath("ta", path)) } },
    })),
  );
}
