import type { Metadata } from "next";
import { CalculatorSearch } from "@/components/calculators/CalculatorSearch";
import { CTA } from "@/components/shared/CTA";
import { PageHero } from "@/components/shared/PageHero";
import { Section } from "@/components/shared/Section";
import { getDictionary } from "@/dictionaries";
import { en } from "@/dictionaries/en";
import { fmt, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

export function calculatorsMetadata(lang: Locale): Metadata {
  const t = getDictionary(lang);
  return pageMetadata({ lang, title: t.calculators.metaTitle, description: t.calculators.metaDescription, path: "/calculators" });
}

// English names let visitors search in English on the Tamil page.
const englishNames = {
  items: Object.fromEntries(Object.entries(en.calculators.items).map(([id, item]) => [id, `${item.name} ${item.description}`])),
  planned: en.calculators.planned,
};

export function CalculatorsPage({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  const c = t.calculators;
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} description={fmt(c.description, { note: c.expansionNote })} />
      <Section tone="surface">
        <CalculatorSearch t={c} english={englishNames} />
        <p className="mt-10 text-sm text-muted">{t.disclaimers.estimates}</p>
        <p className="mt-2 text-sm text-muted">{t.disclaimers.design}</p>
      </Section>
      <CTA t={t} lang={lang} />
    </>
  );
}
