import type { Metadata } from "next";
import { CalculatorSearch } from "@/components/calculators/CalculatorSearch";
import { CTA } from "@/components/shared/CTA";
import { PageHero } from "@/components/shared/PageHero";
import { Section } from "@/components/shared/Section";
import { expansionNote } from "@/data/calculators";
import { disclaimers } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Construction Calculators | BernBuild",
  description: "BernBuild calculators: quantity takeoffs, BBS, converters and Civil Pro engineering calculators. 100+ calculators and formulas coming in updates.",
  path: "/calculators",
});

export default function CalculatorsPage() {
  return (
    <>
      <PageHero eyebrow="Calculator catalogue" title="Essential calculators for construction and civil engineering" description={`Quantity takeoffs, site tools and Civil Pro engineering calculators in the BernBuild Android app. ${expansionNote}`} />
      <Section tone="surface">
        <CalculatorSearch />
        <p className="mt-10 text-sm text-muted">{disclaimers.estimates}</p>
        <p className="mt-2 text-sm text-muted">{disclaimers.design}</p>
      </Section>
      <CTA />
    </>
  );
}
