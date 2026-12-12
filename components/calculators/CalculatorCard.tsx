import { ChevronDown } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { Dictionary } from "@/dictionaries";
import { fmt } from "@/lib/i18n";
import type { Calculator } from "@/types/calculator";

type CalculatorsText = Dictionary["calculators"];

export function CalculatorCard({ calculator, t }: { calculator: Calculator; t: CalculatorsText }) {
  const { id, category, status, icon: Icon } = calculator;
  const text = t.items[id];
  if (!text) return null;
  return (
    <Card id={id} className="card-lift flex h-full scroll-mt-28 flex-col">
      <div className="flex items-start justify-between gap-3">
        <span className="icon-tile size-12">
          <Icon aria-hidden className="size-5" />
        </span>
        <span className="rounded-full border border-border bg-surface px-3 py-1 text-[13px] font-medium text-muted">{t.status[status]}</span>
      </div>
      <p className="mt-5 text-[13px] font-semibold uppercase tracking-wider text-accent-strong">{t.categories[category]}</p>
      <h3 className="mt-1 text-lg font-bold">{text.name}</h3>
      <p className="mt-2 text-muted">{text.description}</p>
      {text.exampleUse && (
        <p className="mt-4 rounded-button border-l-4 border-accent bg-surface p-3 text-sm">
          <span className="font-semibold">{t.example}</span>
          {text.exampleUse}
        </p>
      )}
      {text.covers && (
        <details className="group mt-auto pt-3">
          <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1.5 text-sm font-semibold text-brand">
            {t.learnMore} <span className="sr-only">{fmt(t.aboutName, { name: text.name })}</span>
            <ChevronDown aria-hidden className="size-4 transition-transform group-open:rotate-180" />
          </summary>
          <p className="text-sm font-semibold">{t.whatItCovers}</p>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-muted">
            {text.covers.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </details>
      )}
    </Card>
  );
}
