import Link from "next/link";
import { PricingCards } from "@/components/shared/PricingCards";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { siteConfig } from "@/lib/constants";

export function PricingPreview() {
  return (
    <Section>
      <SectionHeading eyebrow="Pricing" title="Start free, add Pro when you need backup" description={`${siteConfig.proName} is an Android subscription.`} />
      <div className="mt-12">
        <PricingCards />
      </div>
      <p className="mt-6 text-center">
        <Link href="/pricing" className="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4">Compare Free and Pro</Link>
      </p>
    </Section>
  );
}
