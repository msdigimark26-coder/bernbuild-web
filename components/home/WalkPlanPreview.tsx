import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { FloorPlanIllustration } from "@/components/shared/Illustrations";
import { Reveal } from "@/components/shared/Reveal";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { walkPlanHighlights } from "@/data/walkplan";
import { disclaimers, walkPlan } from "@/lib/constants";

export function WalkPlanPreview() {
  return (
    <Section tone="dark">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <SectionHeading align="left" onDark eyebrow={walkPlan.fullName} title={walkPlan.tagline} description="Define your rooms, walk the boundaries and get a conceptual 2D floor plan." />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {walkPlanHighlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm">
                <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-accent-soft" />
                {item}
              </li>
            ))}
          </ul>
          <Button asChild variant="accent" size="lg" className="mt-8">
            <Link href="/features#walkplan">More about {walkPlan.name} <ArrowRight aria-hidden /></Link>
          </Button>
          <p className="mt-5 max-w-lg text-[13px] text-white/75">{disclaimers.walkPlan}</p>
        </Reveal>
        <Reveal delay={0.1} className="flex justify-center">
          <FloorPlanIllustration />
        </Reveal>
      </div>
    </Section>
  );
}
