import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { NewBadge } from "@/components/shared/NewBadge";
import { Reveal } from "@/components/shared/Reveal";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import type { Dictionary } from "@/dictionaries";
import { featureById } from "@/data/features";
import { localePath, type Locale } from "@/lib/i18n";

const highlighted = ["construction-calculator", "cloud-backup", "site-map", "project-management", "cost-estimation", "site-media"];

export function Why({ t }: { t: Dictionary }) {
  const w = t.home.why;
  return (
    <Section>
      <SectionHeading eyebrow={w.eyebrow} title={w.title} description={w.description} />
      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {w.reasons.map((r, i) => (
          <Reveal key={r.title} delay={i * 0.08} className="border-t-2 border-brand pt-5">
            <h3 className="text-lg font-bold">{r.title}</h3>
            <p className="mt-2 text-muted">{r.text}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Features({ t, lang }: { t: Dictionary; lang: Locale }) {
  return (
    <Section tone="surface">
      <SectionHeading eyebrow={t.home.core.eyebrow} title={t.home.core.title} />
      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {highlighted.map(featureById).map((feature, i) => {
          const text = t.features.items[feature.id]!;
          return (
            <li key={feature.id}>
              <Reveal delay={(i % 3) * 0.08} className="h-full">
                <Link
                  href={`${localePath(lang, "/features")}#${feature.id}`}
                  className="group flex h-full flex-col rounded-card border border-border bg-background p-6 shadow-card transition-transform hover:-translate-y-1"
                >
                  <span className="flex items-start justify-between gap-3">
                    <span className="grid size-11 place-items-center rounded-button bg-primary-light text-brand">
                      <feature.icon aria-hidden className="size-5" />
                    </span>
                    {feature.isNew && <NewBadge label={t.common.newBadge} />}
                  </span>
                  <h3 className="mt-5 text-lg font-bold">{text.title}</h3>
                  <p className="mt-2 text-muted">{text.summary}</p>
                  <span className="mt-auto flex items-center gap-1.5 pt-5 text-sm font-semibold text-brand">
                    {t.common.learnMore} <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
