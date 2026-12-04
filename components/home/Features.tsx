import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/shared/Reveal";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { featureById } from "@/data/features";

const reasons = [
  { title: "Quantities, not just numbers", text: "Takeoffs return the materials you order: bags, bricks, litres and tiles." },
  { title: "Built for the site", text: "Offline-first storage keeps your estimates on the phone when signal drops." },
  { title: "Your rates, your estimate", text: "Set your own material, labour and plant rates and wastage allowances." },
];

const highlighted = ["construction-calculator", "material-estimation", "cost-estimation", "project-management", "offline-first", "site-media"];

export function Why() {
  return (
    <Section>
      <SectionHeading eyebrow="Why BernBuild" title="From a measurement to a material order" description="One app for the calculations that happen between the drawing and the site." />
      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {reasons.map((r, i) => (
          <Reveal key={r.title} delay={i * 0.08} className="border-t-2 border-primary pt-5">
            <h3 className="text-lg font-bold">{r.title}</h3>
            <p className="mt-2 text-muted">{r.text}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Features() {
  return (
    <Section tone="surface">
      <SectionHeading eyebrow="Core capabilities" title="The tools you reach for on site" />
      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {highlighted.map(featureById).map((feature, i) => (
          <li key={feature.id}>
            <Reveal delay={(i % 3) * 0.08} className="h-full">
              <Link href={`/features#${feature.id}`} className="group flex h-full flex-col rounded-card border border-border bg-background p-6 shadow-card transition-transform hover:-translate-y-1">
                <span className="grid size-11 place-items-center rounded-button bg-primary-light text-primary">
                  <feature.icon aria-hidden className="size-5" />
                </span>
                <h3 className="mt-5 text-lg font-bold">{feature.title}</h3>
                <p className="mt-2 text-muted">{feature.summary}</p>
                <span className="mt-auto flex items-center gap-1.5 pt-5 text-sm font-semibold text-primary">
                  Learn more <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
