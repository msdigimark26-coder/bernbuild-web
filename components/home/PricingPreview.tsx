import Link from "next/link";
import { PricingCards } from "@/components/shared/PricingCards";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import type { Dictionary } from "@/dictionaries";
import { siteConfig } from "@/lib/constants";
import { fmt, localePath, type Locale } from "@/lib/i18n";

export function PricingPreview({ t, lang }: { t: Dictionary; lang: Locale }) {
  const p = t.home.pricing;
  return (
    <Section>
      <SectionHeading eyebrow={p.eyebrow} title={p.title} description={fmt(p.description, { pro: siteConfig.proName })} />
      <div className="mt-12">
        <PricingCards t={t} lang={lang} />
      </div>
      <p className="mt-6 text-center">
        <Link href={localePath(lang, "/pricing")} className="inline-flex min-h-11 items-center font-semibold text-brand underline underline-offset-4">
          {p.compare}
        </Link>
      </p>
    </Section>
  );
}
