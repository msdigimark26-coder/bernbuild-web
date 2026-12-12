import { Check, Minus } from "lucide-react";
import type { Metadata } from "next";
import { FAQ } from "@/components/home/FAQ";
import { PageHero } from "@/components/shared/PageHero";
import { PricingCards } from "@/components/shared/PricingCards";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { getDictionary } from "@/dictionaries";
import { comparison } from "@/data/pricing";
import { siteConfig } from "@/lib/constants";
import { fmt, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

export function pricingMetadata(lang: Locale): Metadata {
  const t = getDictionary(lang);
  return pageMetadata({ lang, title: t.pricing.metaTitle, description: t.pricing.metaDescription, path: "/pricing" });
}

function Mark({ on, labels }: { on: boolean; labels: { yes: string; no: string } }) {
  return (
    <>
      {on ? <Check aria-hidden className="mx-auto size-5 text-brand" /> : <Minus aria-hidden className="mx-auto size-5 text-muted" />}
      <span className="sr-only">{on ? labels.yes : labels.no}</span>
    </>
  );
}

export function PricingPage({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  const p = t.pricing;
  const labels = { yes: p.included, no: p.notIncluded };
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} description={fmt(p.description, { pro: siteConfig.proName })} />
      <Section tone="surface">
        <h2 className="sr-only">{p.plansHeading}</h2>
        <PricingCards t={t} lang={lang} />
        <p className="mx-auto mt-6 max-w-2xl text-center text-sm text-muted">{p.renewNote}</p>
      </Section>
      <Section>
        <SectionHeading title={p.compareTitle} />
        <div className="mx-auto mt-14 max-w-5xl overflow-hidden rounded-card border border-border shadow-card">
          <table className="w-full table-fixed text-sm sm:text-base">
            <caption className="sr-only">{p.tableCaption}</caption>
            <thead className="bg-hero text-white">
              <tr>
                <th scope="col" className="w-1/2 p-4 text-left sm:p-5">{p.feature}</th>
                <th scope="col" className="p-4">{p.free}</th>
                <th scope="col" className="p-4">{p.pro}</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.row} className="border-t border-border transition-colors odd:bg-surface/60 hover:bg-primary-light">
                  <th scope="row" className="p-4 text-left font-medium">{p.rows[row.row]}</th>
                  <td className="p-4"><Mark on={row.free} labels={labels} /></td>
                  <td className="p-4"><Mark on={row.pro} labels={labels} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
      <FAQ items={t.faq.pricing} title={p.faqTitle} />
    </>
  );
}
