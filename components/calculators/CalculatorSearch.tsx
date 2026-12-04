"use client";

import { Clock, Search } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { calculators, categoryLabels, civilCalculators, disciplineLabels, plannedCalculators } from "@/data/calculators";
import { cn } from "@/lib/utils";
import type { CivilDiscipline } from "@/types/calculator";
import { CalculatorGrid } from "./CalculatorGrid";

type Filter = "all" | "quantity" | CivilDiscipline;

const disciplines = Object.entries(disciplineLabels) as [CivilDiscipline, string][];
const filters: [Filter, string][] = [["all", "All"], ["quantity", "Quantity & Tools"], ...disciplines];

// Data is imported here because icon components cannot be passed from a server component.
export function CalculatorSearch() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  const term = query.trim().toLowerCase();
  const matches = (...text: string[]) => text.join(" ").toLowerCase().includes(term);

  const quantity =
    filter === "all" || filter === "quantity"
      ? calculators.filter((c) => matches(c.name, c.description, categoryLabels[c.category], ...(c.covers ?? [])))
      : [];
  const civil = civilCalculators.filter(
    (c) => (filter === "all" || filter === c.discipline) && matches(c.name, disciplineLabels[c.discipline]),
  );
  const planned = filter === "all" ? plannedCalculators.filter((name) => matches(name)) : [];
  const shown = quantity.length + civil.length;

  return (
    <div>
      <div className="relative max-w-md">
        <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
        <Input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search concrete, beam, soil, survey…" aria-label="Search calculators" className="pl-12" />
      </div>
      <div role="group" aria-label="Filter by group" className="mt-4 flex flex-wrap gap-2">
        {filters.map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={filter === value}
            onClick={() => setFilter(value)}
            className={cn("min-h-11 rounded-button border px-4 text-sm font-medium", filter === value ? "border-primary bg-primary text-white" : "border-border bg-background hover:bg-primary-light")}
          >
            {label}
          </button>
        ))}
      </div>
      {/* Result count appears only while searching or filtering. */}
      <p role="status" className="my-5 min-h-5 text-sm text-muted">
        {term || filter !== "all" ? `${shown} ${shown === 1 ? "match" : "matches"}` : ""}
      </p>

      {shown === 0 && planned.length === 0 && (
        <p className="rounded-card border border-dashed border-border p-8 text-center text-muted">No calculator matches that search. Try a word such as “tiles” or “beam”, or choose All.</p>
      )}

      {civil.length > 0 && (
        <section aria-labelledby="civil-title" className="mb-12">
          <h2 id="civil-title" className="text-h3 font-bold">Civil Pro calculators</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {disciplines.map(([discipline, label]) => {
              const items = civil.filter((c) => c.discipline === discipline);
              if (items.length === 0) return null;
              return (
                <div key={discipline} className="rounded-card border border-border bg-background p-6 shadow-card">
                  <h3 className="text-[13px] font-semibold uppercase tracking-wider text-accent-strong">{label}</h3>
                  <ul className="mt-3 divide-y divide-border">
                    {items.map((c) => (
                      <li key={c.name} className="py-2.5 font-medium">{c.name}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {quantity.length > 0 && (
        <section aria-labelledby="quantity-title">
          <h2 id="quantity-title" className="text-h3 mb-5 font-bold">Quantity calculators and tools</h2>
          <CalculatorGrid items={quantity} />
        </section>
      )}

      {planned.length > 0 && (
        <section aria-labelledby="planned-title" className="mt-12">
          <h2 id="planned-title" className="text-h3 font-bold">Coming soon</h2>
          <p className="mt-1 text-muted">Planned, not yet available in the app.</p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {planned.map((name) => (
              <li key={name} className="flex items-center gap-3 rounded-card border border-dashed border-muted/50 bg-background p-4 font-medium">
                <Clock aria-hidden className="size-5 shrink-0 text-accent-strong" />
                {name}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
