import { ChevronDown } from "lucide-react";
import { Card } from "@/components/ui/card";
import { categoryLabels } from "@/data/calculators";
import type { Calculator } from "@/types/calculator";

const statusLabels = { available: "In the app", beta: "Beta", "coming-soon": "Coming soon" };

export function CalculatorCard({ calculator }: { calculator: Calculator }) {
  const { id, name, description, category, covers, exampleUse, status, icon: Icon } = calculator;
  return (
    <Card id={id} className="flex h-full flex-col">
      <div className="flex items-start justify-between gap-3">
        <span className="grid size-11 place-items-center rounded-button bg-primary text-white">
          <Icon aria-hidden className="size-5" />
        </span>
        <span className="rounded-full bg-surface px-3 py-1 text-[13px] font-medium text-muted">{statusLabels[status]}</span>
      </div>
      <p className="mt-5 text-[13px] font-semibold uppercase tracking-wider text-accent-strong">{categoryLabels[category]}</p>
      <h3 className="mt-1 text-lg font-bold">{name}</h3>
      <p className="mt-2 text-muted">{description}</p>
      {exampleUse && (
        <p className="mt-4 rounded-button bg-surface p-3 text-sm">
          <span className="font-semibold">Example: </span>
          {exampleUse}
        </p>
      )}
      {covers && (
        <details className="group mt-auto pt-3">
          <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1.5 text-sm font-semibold text-primary">
            Learn more <span className="sr-only">about {name}</span>
            <ChevronDown aria-hidden className="size-4 transition-transform group-open:rotate-180" />
          </summary>
          <p className="text-sm font-semibold">What it covers</p>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-muted">
            {covers.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </details>
      )}
    </Card>
  );
}
