import { Check } from "lucide-react";
import { QuoteSample } from "@/components/shared/Illustrations";
import { Reveal } from "@/components/shared/Reveal";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";

const points = ["Built from your material and labour rates", "Rate snapshots saved with each project", "Export as PDF and share"];

export function Estimates() {
  return (
    <Section>
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal className="flex justify-center">
          <QuoteSample />
        </Reveal>
        <Reveal delay={0.1}>
          <SectionHeading align="left" eyebrow="Professional estimates" title="Hand over a document, not a screenshot" description="Turn a takeoff into a PDF estimate your client or contractor can read." />
          <ul className="mt-8 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-3">
                <Check aria-hidden className="size-5 shrink-0 text-primary" />
                {p}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
