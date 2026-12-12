import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { PricingCards } from "@/components/shared/PricingCards";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import type { Dictionary } from "@/dictionaries";
import { siteConfig } from "@/lib/constants";
import { fmt, localePath, type Locale } from "@/lib/i18n";

export function PricingPreview({ t, lang }: { t: Dictionary; lang: Locale }) {
  const p = t.home.pricing;
  return (
    <Section>
      <SectionHeading eyebrow={p.eyebrow} title={p.title} description={fmt(p.description, { pro: siteConfig.proName })} />
      <div className="mt-16">
        <PricingCards t={t} lang={lang} />
      </div>
      <p className="mt-8 text-center">
        <Button asChild variant="ghost">
          <Link href={localePath(lang, "/pricing")}>
            {p.compare} <ArrowRight aria-hidden />
          </Link>
        </Button>
      </p>
    </Section>
  );
}
