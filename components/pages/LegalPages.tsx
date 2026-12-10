import type { Metadata } from "next";
import { LegalPage } from "@/components/shared/LegalPage";
import { getDictionary } from "@/dictionaries";
import type { Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

export type LegalKey = "privacy" | "terms" | "contentRights";
const paths: Record<LegalKey, string> = { privacy: "/privacy", terms: "/terms", contentRights: "/content-rights" };

export function legalMetadata(lang: Locale, key: LegalKey): Metadata {
  const doc = getDictionary(lang).legal[key];
  const metadata = pageMetadata({ lang, title: doc.metaTitle, description: doc.metaDescription, path: paths[key] });
  if (lang === "en" && key === "privacy") {
    return {
      ...metadata,
      alternates: {
        canonical: paths[key],
        languages: { en: paths[key], "x-default": paths[key] },
      },
    };
  }
  return metadata;
}

export function LegalDocPage({ lang, doc }: { lang: Locale; doc: LegalKey }) {
  const t = getDictionary(lang);
  return <LegalPage doc={t.legal[doc]} path={paths[doc]} t={t} lang={lang} showDraftNotice={doc !== "privacy"} />;
}
