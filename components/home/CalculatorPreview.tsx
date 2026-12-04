import { ArrowRight, Building2, Calculator, Compass, Droplets, Mountain, Route } from "lucide-react";
import Link from "next/link";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { disciplineLabels, expansionNote } from "@/data/calculators";
import type { CivilDiscipline } from "@/types/calculator";

const icons = { structural: Building2, geotechnical: Mountain, transportation: Route, water: Droplets, surveying: Compass };

const groups = [
  { label: "Quantity & Tools", icon: Calculator },
  ...(Object.entries(disciplineLabels) as [CivilDiscipline, string][]).map(([id, label]) => ({ label, icon: icons[id] })),
];

export function CalculatorPreview() {
  return (
    <Section>
      <SectionHeading eyebrow="Calculator ecosystem" title="Essential calculators for every site" description={expansionNote} />
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map(({ label, icon: Icon }) => (
          <li key={label} className="flex items-center gap-4 rounded-card border border-border p-5">
            <span className="grid size-11 shrink-0 place-items-center rounded-button bg-primary text-white">
              <Icon aria-hidden className="size-5" />
            </span>
            <span className="font-semibold">{label}</span>
          </li>
        ))}
      </ul>
      <div className="mt-10 text-center">
        <Button asChild variant="outline">
          <Link href="/calculators">View all calculators <ArrowRight aria-hidden /></Link>
        </Button>
      </div>
    </Section>
  );
}
