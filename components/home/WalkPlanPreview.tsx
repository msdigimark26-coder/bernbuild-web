import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { FloorPlanIllustration } from "@/components/shared/Illustrations";
import { Reveal } from "@/components/shared/Reveal";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import type { Dictionary } from "@/dictionaries";
import { walkPlan } from "@/lib/constants";
import { fmt, localePath, type Locale } from "@/lib/i18n";

export function WalkPlanPreview({ t, lang }: { t: Dictionary; lang: Locale }) {
  const w = t.home.walkplan;
  return (
    <Section tone="dark">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <SectionHeading align="left" onDark eyebrow={walkPlan.fullName} title={w.tagline} description={w.description} />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {w.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 rounded-button border border-white/10 bg-white/[0.04] px-3.5 py-3 text-sm">
                <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-accent-soft" />
                {item}
              </li>
            ))}
          </ul>
          <Button asChild variant="accent" size="lg" className="mt-8">
            <Link href={`${localePath(lang, "/features")}#walkplan`}>
              {fmt(w.cta, { name: walkPlan.name })} <ArrowRight aria-hidden />
            </Link>
          </Button>
          <p className="mt-5 max-w-lg text-[13px] text-white/75">{t.disclaimers.walkPlan}</p>
        </Reveal>
        <Reveal delay={0.1} className="flex justify-center">
          <FloorPlanIllustration t={t.illustrations} lang={lang} />
        </Reveal>
      </div>
    </Section>
  );
}
