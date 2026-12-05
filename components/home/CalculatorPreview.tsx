import { ArrowRight, Building2, Calculator, Compass, Droplets, Mountain, Route } from "lucide-react";
import Link from "next/link";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import type { Dictionary } from "@/dictionaries";
import { disciplines } from "@/data/calculators";
import { localePath, type Locale } from "@/lib/i18n";

const icons = { structural: Building2, geotechnical: Mountain, transportation: Route, water: Droplets, surveying: Compass };

export function CalculatorPreview({ t, lang }: { t: Dictionary; lang: Locale }) {
  const c = t.calculators;
  const groups = [{ label: c.quantityGroup, icon: Calculator }, ...disciplines.map((id) => ({ label: c.disciplines[id], icon: icons[id] }))];
  return (
    <Section>
      <SectionHeading eyebrow={t.home.calculators.eyebrow} title={t.home.calculators.title} description={c.expansionNote} />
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
          <Link href={localePath(lang, "/calculators")}>
            {t.home.calculators.viewAll} <ArrowRight aria-hidden />
          </Link>
        </Button>
      </div>
    </Section>
  );
}
