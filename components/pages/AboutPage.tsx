import type { Metadata } from "next";
import { CTA } from "@/components/shared/CTA";
import { PageHero } from "@/components/shared/PageHero";
import { PoweredBy } from "@/components/shared/PoweredBy";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getDictionary } from "@/dictionaries";
import { poweredBy } from "@/lib/constants";
import { fmt, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

export function aboutMetadata(lang: Locale): Metadata {
  const t = getDictionary(lang);
  return pageMetadata({ lang, title: t.about.metaTitle, description: t.about.metaDescription, path: "/about" });
}

export function AboutPage({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  const a = t.about;
  return (
    <>
      <PageHero eyebrow={a.eyebrow} title={t.meta.tagline} description={a.heroText} />
      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <SectionHeading align="left" eyebrow={a.whyEyebrow} title={a.whyTitle} />
          <p className="text-lg text-muted">{a.whyText}</p>
        </div>
      </Section>
      <Section tone="surface">
        <SectionHeading title={a.problemsTitle} />
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {a.problems.map((p) => (
            <Card key={p.title}>
              <h3 className="text-lg font-bold">{p.title}</h3>
              <p className="mt-2 text-muted">{p.text}</p>
            </Card>
          ))}
        </div>
      </Section>
      <Section>
        <SectionHeading eyebrow={a.philosophyEyebrow} title={a.philosophyTitle} />
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {a.principles.map((p) => (
            <div key={p.title} className="border-t-2 border-brand pt-5">
              <h3 className="text-lg font-bold">{p.title}</h3>
              <p className="mt-2 text-muted">{p.text}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section tone="surface">
        <SectionHeading eyebrow={a.roadmapEyebrow} title={a.roadmapTitle} description={a.roadmapText} />
        <ul className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-3">
          {a.exploring.map((item) => (
            <li key={item} className="rounded-button border border-dashed border-muted/50 bg-background px-4 py-3 font-medium">{item}</li>
          ))}
        </ul>
      </Section>
      <Section>
        <div className="mx-auto max-w-2xl rounded-card border border-border bg-surface p-8 text-center">
          <h2 className="text-h3 font-bold">{fmt(t.poweredBy.template, { name: poweredBy.name })}</h2>
          <p className="mt-3 text-muted">{fmt(t.poweredBy.aboutText, { name: poweredBy.name })}</p>
          <Button asChild className="mt-6">
            <PoweredBy location="about" opensLabel={t.common.opensNewTab} className="text-white">
              {fmt(t.poweredBy.visit, { site: poweredBy.site })}
              <span className="sr-only">{t.common.opensNewTab}</span>
            </PoweredBy>
          </Button>
        </div>
      </Section>
      <CTA t={t} lang={lang} />
    </>
  );
}
