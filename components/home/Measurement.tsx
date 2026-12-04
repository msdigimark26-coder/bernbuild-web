import Link from "next/link";
import { ArIllustration, LevelIllustration } from "@/components/shared/Illustrations";
import { Reveal } from "@/components/shared/Reveal";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { featureById } from "@/data/features";
import { disclaimers } from "@/lib/constants";

export function Measurement() {
  const tools = [
    { feature: featureById("ar-measurement"), visual: <ArIllustration /> },
    { feature: featureById("digital-level"), visual: <LevelIllustration /> },
  ];
  return (
    <Section tone="surface">
      <SectionHeading eyebrow="Measure" title="Your phone as a measuring tool" />
      <div className="mt-12 grid gap-12 md:grid-cols-2">
        {tools.map(({ feature, visual }, i) => (
          <Reveal key={feature.id} delay={i * 0.1} className="flex flex-col items-center text-center">
            {visual}
            <h3 className="text-h3 mt-6 font-bold">{feature.title}</h3>
            <p className="mt-2 max-w-md text-muted">{feature.description}</p>
            <Link href={`/features#${feature.id}`} className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-primary underline underline-offset-4">
              About {feature.title}
            </Link>
          </Reveal>
        ))}
      </div>
      <p className="mx-auto mt-8 max-w-2xl text-center text-[13px] text-muted">{disclaimers.sensors}</p>
    </Section>
  );
}
