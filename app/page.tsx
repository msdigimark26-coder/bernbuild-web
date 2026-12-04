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
import { generalFaqs } from "@/data/faq";
import { siteConfig } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "BernBuild — Construction Calculator & Site Productivity App",
  description: siteConfig.description,
  path: "/",
});

const appSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: siteConfig.name,
  description: siteConfig.description,
  operatingSystem: "Android",
  applicationCategory: "BusinessApplication",
  url: siteConfig.url,
  ...(siteConfig.playStoreUrl && { downloadUrl: siteConfig.playStoreUrl }),
  offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={appSchema} />
      <Hero />
      <ProductPreview />
      <Why />
      <Features />
      <CalculatorPreview />
      <Measurement />
      <WalkPlanPreview />
      <Estimates />
      <AppShowcase />
      <PricingPreview />
      <FAQ items={generalFaqs} />
      <PoweredByBand />
      <CTA id="download" />
    </>
  );
}
