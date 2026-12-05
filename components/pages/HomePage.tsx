import type { Metadata } from "next";
import { AppShowcase } from "@/components/home/AppShowcase";
import { CalculatorPreview } from "@/components/home/CalculatorPreview";
import { Estimates } from "@/components/home/Estimates";
import { FAQ } from "@/components/home/FAQ";
import { Features, Why } from "@/components/home/Features";
import { Hero } from "@/components/home/Hero";
import { Measurement } from "@/components/home/Measurement";
import { PoweredByBand } from "@/components/home/PoweredByBand";
import { PricingPreview } from "@/components/home/PricingPreview";
import { ProductPreview } from "@/components/home/ProductPreview";
import { WalkPlanPreview } from "@/components/home/WalkPlanPreview";
import { CTA } from "@/components/shared/CTA";
import { JsonLd } from "@/components/shared/JsonLd";
import { getDictionary } from "@/dictionaries";
import { siteConfig } from "@/lib/constants";
import { localePath, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

export function homeMetadata(lang: Locale): Metadata {
  const t = getDictionary(lang);
  return pageMetadata({ lang, title: t.meta.siteTitle, description: t.meta.description, path: "/" });
}

export function HomePage({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  const faqs = [...t.faq.general, { question: t.faq.download.question, answer: siteConfig.playStoreUrl ? t.faq.download.live : t.faq.download.soon }];
  const appSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: siteConfig.name,
    description: t.meta.description,
    operatingSystem: "Android",
    applicationCategory: "BusinessApplication",
    inLanguage: ["en", "ta"],
    url: `${siteConfig.url}${localePath(lang, "/")}`,
    ...(siteConfig.playStoreUrl && { downloadUrl: siteConfig.playStoreUrl }),
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
  };

  return (
    <>
      <JsonLd data={appSchema} />
      <Hero t={t} lang={lang} />
      <ProductPreview t={t} />
      <Why t={t} />
      <Features t={t} lang={lang} />
      <CalculatorPreview t={t} lang={lang} />
      <Measurement t={t} lang={lang} />
      <WalkPlanPreview t={t} lang={lang} />
      <Estimates t={t} />
      <AppShowcase t={t} />
      <PricingPreview t={t} lang={lang} />
      <FAQ items={faqs} title={t.home.faqTitle} />
      <PoweredByBand t={t} />
      <CTA id="download" t={t} lang={lang} />
    </>
  );
}
