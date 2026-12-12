import { Check } from "lucide-react";
import { QuoteSample } from "@/components/shared/Illustrations";
import { Reveal } from "@/components/shared/Reveal";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import type { Dictionary } from "@/dictionaries";

export function Estimates({ t }: { t: Dictionary }) {
  const e = t.home.estimates;
  return (
    <Section>
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal className="flex justify-center">
          <QuoteSample t={t.illustrations} />
        </Reveal>
        <Reveal delay={0.1}>
          <SectionHeading align="left" eyebrow={e.eyebrow} title={e.title} description={e.description} />
          <ul className="mt-10 grid gap-3">
            {e.points.map((p) => (
              <li key={p} className="flex items-center gap-3 rounded-button border border-border bg-surface/60 px-4 py-3 font-medium">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary text-white"><Check aria-hidden className="size-4" /></span>
                {p}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
