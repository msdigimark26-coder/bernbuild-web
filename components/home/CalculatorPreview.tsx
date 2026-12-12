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
      <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map(({ label, icon: Icon }) => (
          <li key={label} className="card-lift group flex items-center gap-4 rounded-card border border-border bg-background p-5 shadow-card">
            <span className="icon-tile size-12 shrink-0 transition-transform duration-300 group-hover:scale-110">
              <Icon aria-hidden className="size-5" />
            </span>
            <span className="text-lg font-semibold">{label}</span>
          </li>
        ))}
      </ul>
      <div className="mt-12 text-center">
        <Button asChild variant="outline" size="lg">
          <Link href={localePath(lang, "/calculators")}>
            {t.home.calculators.viewAll} <ArrowRight aria-hidden />
          </Link>
        </Button>
      </div>
    </Section>
  );
}
