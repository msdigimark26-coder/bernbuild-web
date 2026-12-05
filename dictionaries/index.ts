import type { Locale } from "@/lib/i18n";
import { en, type Dictionary } from "./en";
import { ta } from "./ta";

const dictionaries: Record<Locale, Dictionary> = { en, ta };

/** Server-only: the full text for one language. Pass small slices to client components. */
export function getDictionary(lang: Locale): Dictionary {
  return dictionaries[lang];
}

export type { Dictionary };
