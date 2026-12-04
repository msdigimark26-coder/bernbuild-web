import type { Metadata } from "next";
import { PoweredBy } from "@/components/shared/PoweredBy";
import { CTA } from "@/components/shared/CTA";
import { PageHero } from "@/components/shared/PageHero";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { poweredBy } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "About BernBuild — Construction Technology for the Site",
  description: "Why BernBuild exists, the site problems it solves, its product philosophy and what is being explored next.",
  path: "/about",
});

const problems = [
  { title: "Scattered calculations", text: "Quantities worked out on paper or in chat are hard to find again. BernBuild groups them by project." },
  { title: "Repeated formulas", text: "Re-deriving the same material takeoff invites mistakes. Calculators apply the same method each time." },
  { title: "Weak connectivity", text: "Sites often have poor signal. Estimates and rates are stored on the device." },
  { title: "Changing rates", text: "Prices move. Projects keep a snapshot of the rates they were estimated with." },
];

const principles = [
  { title: "Accuracy is stated honestly", text: "Estimates are estimates, sensor readings are approximate and conceptual plans are labelled as such." },
  { title: "Offline first", text: "Core site work should not wait for a network." },
  { title: "You control the assumptions", text: "Rates, wastage and units are yours to set." },
];

const exploring = ["Room squareness checker", "Tile layout planner", "Wall plumb check", "Floor slope check"];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About" title="Measure accurately. Build confidently." description="BernBuild helps construction professionals calculate accurately, manage construction projects, prepare professional estimates and improve on-site productivity." />
      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <SectionHeading align="left" eyebrow="Why it exists" title="Site decisions need quick, traceable numbers" />
          <p className="text-lg text-muted">
            Civil and site engineers, contractors, architects, quantity surveyors, students and individual builders all need quantities they can check and explain. BernBuild puts those calculations, measurements and project records on the phone already in their pocket.
          </p>
        </div>
      </Section>
      <Section tone="surface">
        <SectionHeading title="Problems it solves" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {problems.map((p) => (
            <Card key={p.title}>
              <h3 className="text-lg font-bold">{p.title}</h3>
              <p className="mt-2 text-muted">{p.text}</p>
            </Card>
          ))}
        </div>
      </Section>
      <Section>
        <SectionHeading eyebrow="Philosophy" title="How we build" />
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {principles.map((p) => (
            <div key={p.title} className="border-t-2 border-primary pt-5">
              <h3 className="text-lg font-bold">{p.title}</h3>
              <p className="mt-2 text-muted">{p.text}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section tone="surface">
        <SectionHeading eyebrow="Roadmap" title="Ideas being explored" description="These are not available today and have no release date. Plans may change." />
        <ul className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-3">
          {exploring.map((item) => (
            <li key={item} className="rounded-button border border-dashed border-muted/50 bg-background px-4 py-3 font-medium">{item}</li>
          ))}
        </ul>
      </Section>
      <Section>
        <div className="mx-auto max-w-2xl rounded-card border border-border bg-surface p-8 text-center">
          <h2 className="text-h3 font-bold">Powered by {poweredBy.name}</h2>
          <p className="mt-3 text-muted">BernBuild is powered by {poweredBy.name}. Visit their website to learn more.</p>
          <Button asChild className="mt-6">
            <PoweredBy location="about" className="text-white">
              Visit {poweredBy.site}
              <span className="sr-only">(opens in a new tab)</span>
            </PoweredBy>
          </Button>
        </div>
      </Section>
      <CTA />
    </>
  );
}
