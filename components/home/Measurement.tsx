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
      <div className="mt-12 grid gap-12 md:grid-cols-2 lg:grid-cols-3">
        {tools.map(({ id, visual }, index) => {
          const feature = featureById(id);
          const text = t.features.items[id]!;
          return (
            <Reveal key={id} delay={index * 0.1} className="flex flex-col items-center text-center">
              {visual}
              <h3 className="text-h3 mt-6 flex flex-wrap items-center justify-center gap-2 font-bold">
                {text.title}
                {feature.isNew && <NewBadge label={t.common.newBadge} />}
              </h3>
              <p className="mt-2 max-w-md text-muted">{text.description}</p>
              <Link href={`${localePath(lang, "/features")}#${id}`} className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-brand underline underline-offset-4">
                {fmt(t.home.measure.about, { title: text.title })}
              </Link>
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
