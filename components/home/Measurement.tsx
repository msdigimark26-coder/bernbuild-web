import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArIllustration, CompassIllustration, LevelIllustration } from "@/components/shared/Illustrations";
import { NewBadge } from "@/components/shared/NewBadge";
import { Reveal } from "@/components/shared/Reveal";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import type { Dictionary } from "@/dictionaries";
import { featureById } from "@/data/features";
import { fmt, localePath, type Locale } from "@/lib/i18n";

export function Measurement({ t, lang }: { t: Dictionary; lang: Locale }) {
  const i = t.illustrations;
  const tools: { id: string; visual: ReactNode }[] = [
    { id: "ar-measurement", visual: <ArIllustration t={i} /> },
    { id: "digital-level", visual: <LevelIllustration t={i} /> },
    { id: "compass", visual: <CompassIllustration t={i} /> },
  ];
  return (
    <Section tone="surface">
      <SectionHeading eyebrow={t.home.measure.eyebrow} title={t.home.measure.title} />
      <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {tools.map(({ id, visual }, index) => {
          const feature = featureById(id);
          const text = t.features.items[id]!;
          return (
            <Reveal key={id} delay={index * 0.1} className="h-full">
              <div className="card-lift flex h-full flex-col items-center rounded-card border border-border bg-background p-7 text-center shadow-card">
              {visual}
              <h3 className="text-h3 mt-6 flex flex-wrap items-center justify-center gap-2 font-bold">
                {text.title}
                {feature.isNew && <NewBadge label={t.common.newBadge} />}
              </h3>
              <p className="mt-2 max-w-md text-muted">{text.description}</p>
              <Link href={`${localePath(lang, "/features")}#${id}`} className="group mt-auto inline-flex min-h-11 items-center gap-1.5 pt-3 text-sm font-semibold text-brand underline-offset-4 hover:underline">
                {fmt(t.home.measure.about, { title: text.title })}
                <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              </div>
            </Reveal>
          );
        })}
      </div>
      <p className="mx-auto mt-8 max-w-2xl text-center text-[13px] text-muted">
        {t.disclaimers.sensors} {t.disclaimers.compass}
      </p>
    </Section>
  );
}
