export const locales = ["en", "ta"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** English lives at the root (/features); Tamil under /ta (/ta/features). */
export function localePath(lang: Locale, path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (lang === "en") return clean;
  return clean === "/" ? "/ta" : `/ta${clean}`;
}

/** Splits a browser path into its language and the language-free path. */
export function splitLocale(pathname: string): { lang: Locale; path: string } {
  for (const prefix of ["/ta", "/en"] as const) {
    if (pathname === prefix || pathname.startsWith(`${prefix}/`)) {
      return { lang: prefix === "/ta" ? "ta" : "en", path: pathname.slice(prefix.length) || "/" };
    }
  }
  return { lang: "en", path: pathname || "/" };
}

/** Replaces {name} placeholders. */
export function fmt(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));
}

