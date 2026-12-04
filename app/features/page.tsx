import type { Metadata } from "next";
import Link from "next/link";
import { CTA } from "@/components/shared/CTA";
import { DownloadButton } from "@/components/shared/DownloadButton";
import { FeatureVisualView } from "@/components/shared/FeatureVisualView";
import { OfflineHighlight } from "@/components/shared/OfflineHighlight";
import { PageHero } from "@/components/shared/PageHero";
import { Reveal } from "@/components/shared/Reveal";
import { Container } from "@/components/shared/Section";
import { Button } from "@/components/ui/button";
import { features } from "@/data/features";
import { pageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "Features — Calculators, Measurement & Estimates | BernBuild",
  description: "Construction calculators, AR distance measurement, digital level, WalkPlan, project folders, rates and PDF estimates in the BernBuild app.",
  path: "/features",
});

export default function FeaturesPage() {
  return (
    <>
      <PageHero eyebrow="Features" title="Everything between the tape and the estimate" description="What BernBuild does, what each tool is good for and where its limits are.">
        <DownloadButton label="Download BernBuild" location="features_hero" size="lg" />
        <Button asChild variant="onDark" size="lg">
          <Link href="/calculators">See the calculators</Link>
        </Button>
      </PageHero>
      <OfflineHighlight />
      <nav aria-label="Features on this page" className="border-b border-border bg-surface py-4">
        <Container>
          <ul className="flex flex-wrap gap-2">
            {features.map((f) => (
              <li key={f.id}>
                <a href={`#${f.id}`} className="inline-flex min-h-11 items-center rounded-button border border-border bg-background px-3 text-sm font-medium hover:bg-primary-light">
                  {f.title}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>
      {features.map((feature, index) => (
        <section key={feature.id} id={feature.id} aria-labelledby={`${feature.id}-title`} className={cn("py-16 sm:py-20", index % 2 === 1 && "bg-surface")}>
          <Container className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <span className="grid size-11 place-items-center rounded-button bg-primary text-white">
                <feature.icon aria-hidden className="size-5" />
              </span>
              <h2 id={`${feature.id}-title`} className="text-h2 mt-5 font-bold">{feature.title}</h2>
              <p className="mt-4 text-lg text-muted">{feature.description}</p>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                {([["Benefits", feature.benefits], ["Use cases", feature.useCases]] as const).map(([heading, list]) => (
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
              {feature.note && <p className="mt-6 border-l-2 border-accent pl-4 text-sm text-muted">{feature.note}</p>}
              {feature.cta && <DownloadButton label={feature.cta} location={`features_${feature.id}`} className="mt-6 h-auto min-h-11 whitespace-normal py-2" />}
            </Reveal>
            <div className={cn("flex justify-center", index % 2 === 1 && "lg:order-first")}>
              <FeatureVisualView visual={feature.visual} />
            </div>
          </Container>
        </section>
      ))}
      <CTA />
    </>
  );
}
