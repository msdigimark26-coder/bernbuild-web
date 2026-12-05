import type { Metadata } from "next";
import Link from "next/link";
import { CTA } from "@/components/shared/CTA";
import { DownloadButton } from "@/components/shared/DownloadButton";
import { FeatureVisualView } from "@/components/shared/FeatureVisualView";
import { NewBadge } from "@/components/shared/NewBadge";
import { OfflineHighlight } from "@/components/shared/OfflineHighlight";
import { PageHero } from "@/components/shared/PageHero";
import { Reveal } from "@/components/shared/Reveal";
import { Container } from "@/components/shared/Section";
import { Button } from "@/components/ui/button";
import { getDictionary } from "@/dictionaries";
import { features } from "@/data/features";
import { localePath, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export function featuresMetadata(lang: Locale): Metadata {
  const t = getDictionary(lang);
  return pageMetadata({ lang, title: t.features.metaTitle, description: t.features.metaDescription, path: "/features" });
}

export function FeaturesPage({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  const f = t.features;
  return (
    <>
      <PageHero eyebrow={f.eyebrow} title={f.title} description={f.description}>
        <DownloadButton label={t.common.downloadBernBuild} lang={lang} location="features_hero" size="lg" />
        <Button asChild variant="onDark" size="lg">
          <Link href={localePath(lang, "/calculators")}>{t.common.seeCalculators}</Link>
        </Button>
      </PageHero>
      <OfflineHighlight t={t} lang={lang} />
      <nav aria-label={f.onPage} className="border-b border-border bg-surface py-4">
        <Container>
          <ul className="flex flex-wrap gap-2">
            {features.map((feature) => (
              <li key={feature.id}>
                <a href={`#${feature.id}`} className="inline-flex min-h-11 items-center gap-2 rounded-button border border-border bg-background px-3 text-sm font-medium hover:bg-primary-light">
                  {f.items[feature.id]?.title}
                  {feature.isNew && <span className="size-2 rounded-full bg-accent" aria-hidden />}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>
      {features.map((feature, index) => {
        const text = f.items[feature.id];
        if (!text) return null;
        return (
          <section key={feature.id} id={feature.id} aria-labelledby={`${feature.id}-title`} className={cn("py-16 sm:py-20", index % 2 === 1 && "bg-surface")}>
            <Container className="grid items-center gap-12 lg:grid-cols-2">
              <Reveal>
                <div className="flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-button bg-primary text-white">
                    <feature.icon aria-hidden className="size-5" />
                  </span>
                  {feature.isNew && <NewBadge label={t.common.newBadge} />}
                </div>
                <h2 id={`${feature.id}-title`} className="text-h2 mt-5 font-bold">{text.title}</h2>
                <p className="mt-4 text-lg text-muted">{text.description}</p>
                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  {([[t.common.benefits, text.benefits], [t.common.useCases, text.useCases]] as const).map(([heading, list]) => (
                    <div key={heading}>
                      <h3 className="font-bold">{heading}</h3>
                      <ul className="mt-2 list-disc space-y-1.5 pl-5 text-muted marker:text-accent">
                        {list.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                {text.note && <p className="mt-6 border-l-2 border-accent pl-4 text-sm text-muted">{text.note}</p>}
                {text.cta && (
                  <DownloadButton label={text.cta} lang={lang} location={`features_${feature.id}`} className="mt-6 h-auto min-h-11 whitespace-normal py-2" />
                )}
              </Reveal>
              <div className={cn("flex justify-center", index % 2 === 1 && "lg:order-first")}>
                <FeatureVisualView visual={feature.visual} alt={text.alt} t={t} lang={lang} />
              </div>
            </Container>
          </section>
        );
      })}
      <CTA t={t} lang={lang} />
    </>
  );
}
