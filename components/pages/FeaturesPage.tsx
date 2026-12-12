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
      <nav aria-label={f.onPage} className="glass sticky top-18 z-30 border-b border-border py-3">
        <Container>
          <ul className="-mx-1 flex snap-x gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:thin]">
            {features.map((feature) => (
              <li key={feature.id} className="shrink-0 snap-start">
                <a href={`#${feature.id}`} className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full border border-border bg-background px-4 text-sm font-medium transition-[transform,background-color,border-color,color] duration-200 hover:border-brand/40 hover:bg-primary-light hover:text-brand active:scale-95">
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
          <section key={feature.id} id={feature.id} aria-labelledby={`${feature.id}-title`} className={cn("scroll-mt-36 py-20 sm:py-28", index % 2 === 1 && "bg-surface bg-wash")}>
            <Container className="grid items-center gap-12 lg:grid-cols-2">
              <Reveal>
                <div className="flex items-center gap-3">
                  <span className="icon-tile size-12">
                    <feature.icon aria-hidden className="size-5" />
                  </span>
                  {feature.isNew && <NewBadge label={t.common.newBadge} />}
                </div>
                <h2 id={`${feature.id}-title`} className="text-h2 mt-6 font-extrabold">{text.title}</h2>
                <p className="mt-5 text-lg leading-relaxed text-muted">{text.description}</p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {([[t.common.benefits, text.benefits], [t.common.useCases, text.useCases]] as const).map(([heading, list]) => (
                    <div key={heading} className="rounded-card border border-border bg-background p-5 shadow-card">
                      <h3 className="text-[13px] font-bold uppercase tracking-[0.12em] text-accent-strong">{heading}</h3>
                      <ul className="mt-3 list-disc space-y-1.5 pl-5 text-muted marker:text-accent">
                        {list.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                {text.note && <p className="mt-6 rounded-r-button border-l-4 border-accent bg-accent/5 py-3 pr-4 pl-4 text-sm text-muted">{text.note}</p>}
                {text.cta && (
                  <DownloadButton label={text.cta} lang={lang} location={`features_${feature.id}`} className="mt-6 h-auto min-h-11 whitespace-normal py-2" />
                )}
              </Reveal>
              <div className={cn("relative flex justify-center", index % 2 === 1 && "lg:order-first")}>
                <span aria-hidden className="pointer-events-none absolute inset-0 grid place-items-center"><span className="size-72 rounded-full bg-mint/20 blur-3xl" /></span>
                <div className="relative"><FeatureVisualView visual={feature.visual} alt={text.alt} t={t} lang={lang} /></div>
              </div>
            </Container>
          </section>
        );
      })}
      <CTA t={t} lang={lang} />
    </>
  );
}
