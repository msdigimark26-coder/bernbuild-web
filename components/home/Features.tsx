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
      <div className="mt-16 grid gap-5 md:grid-cols-3">
        {w.reasons.map((r, i) => (
          <Reveal key={r.title} delay={i * 0.08} className="h-full">
            <div className="card-lift h-full rounded-card border border-border bg-background p-7 shadow-card">
            <span aria-hidden className="block text-5xl font-extrabold tracking-tight text-primary-light [-webkit-text-stroke:1px_var(--color-brand)]">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span aria-hidden className="mt-5 block h-0.5 w-10 rounded-full bg-accent" />
            <h3 className="mt-5 text-xl font-bold">{r.title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{r.text}</p>
            </div>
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
      <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {highlighted.map(featureById).map((feature, i) => {
          const text = t.features.items[feature.id]!;
          return (
            <li key={feature.id}>
              <Reveal delay={(i % 3) * 0.08} className="h-full">
                <Link
                  href={`${localePath(lang, "/features")}#${feature.id}`}
                  className="card-lift group flex h-full flex-col overflow-hidden rounded-card border border-border bg-background p-7 shadow-card"
                >
                  {/* Accent bar that grows on hover. */}
                  <span aria-hidden className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-linear-to-r from-brand to-accent transition-transform duration-500 group-hover:scale-x-100" />
                  <span className="flex items-start justify-between gap-3">
                    <span className="icon-tile size-12 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                      <feature.icon aria-hidden className="size-5" />
                    </span>
                    {feature.isNew && <NewBadge label={t.common.newBadge} />}
                  </span>
                  <h3 className="mt-6 text-xl font-bold">{text.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{text.summary}</p>
                  <span className="mt-auto flex items-center gap-1.5 pt-6 text-sm font-semibold text-brand">
                    {t.common.learnMore} <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1.5" />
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
