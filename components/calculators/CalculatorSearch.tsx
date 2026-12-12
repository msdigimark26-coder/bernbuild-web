"use client";

import { Clock, Search } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import type { Dictionary } from "@/dictionaries";
import { calculators, civilCalculators, disciplines } from "@/data/calculators";
import { fmt } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type { CivilDiscipline } from "@/types/calculator";
import { CalculatorGrid } from "./CalculatorGrid";

type Filter = "all" | "quantity" | CivilDiscipline;

// Data is imported here because icon components cannot be passed from a server component.
/** English names, so visitors can search in English on the Tamil page. */
export interface EnglishSearchNames {
  items: Record<string, string>;
  planned: string[];
}

export function CalculatorSearch({ t, english }: { t: Dictionary["calculators"]; english: EnglishSearchNames }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  const filters: [Filter, string][] = [["all", t.all], ["quantity", t.quantityGroup], ...disciplines.map((d): [Filter, string] => [d, t.disciplines[d]])];
  const term = query.trim().toLowerCase();
  // Search the visible language and English, so "beam" also works on the Tamil page.
  const matches = (...text: (string | undefined)[]) => text.filter(Boolean).join(" ").toLowerCase().includes(term);

  const quantity =
    filter === "all" || filter === "quantity"
      ? calculators.filter((c) => {
          const local = t.items[c.id];
          return matches(local?.name, local?.description, english.items[c.id], t.categories[c.category], ...(local?.covers ?? []));
        })
      : [];
  const civil = civilCalculators.filter(
    (c) => (filter === "all" || filter === c.discipline) && matches(t.civil[c.name], c.name, t.disciplines[c.discipline]),
  );
  const planned = filter === "all" ? t.planned.filter((name, i) => matches(name, english.planned[i])) : [];
  const shown = quantity.length + civil.length;

  return (
    <div>
      <div className="relative max-w-xl">
        <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
        <Input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.placeholder} aria-label={t.searchLabel} className="min-h-14 rounded-full pl-12 shadow-card" />
      </div>
      <div role="group" aria-label={t.filterLabel} className="mt-5 flex flex-wrap gap-2">
        {filters.map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={filter === value}
            onClick={() => setFilter(value)}
            className={cn(
              "min-h-11 rounded-full border px-4 text-sm font-medium transition-[transform,background-color,border-color,color,box-shadow] duration-200 active:scale-95",
              filter === value ? "border-primary bg-primary text-white shadow-hover" : "border-border bg-background hover:border-brand/40 hover:bg-primary-light hover:text-brand",
            )}
          >
            {label}
          </button>
        ))}
      </div>
      {/* Result count appears only while searching or filtering. */}
      <p role="status" className="my-5 min-h-5 text-sm text-muted">
        {term || filter !== "all" ? fmt(shown === 1 ? t.matchOne : t.matchMany, { n: shown }) : ""}
      </p>

      {shown === 0 && planned.length === 0 && <p className="rounded-card border border-dashed border-border p-8 text-center text-muted">{t.none}</p>}

      {civil.length > 0 && (
        <section aria-labelledby="civil-title" className="mb-12">
          <h2 id="civil-title" className="text-h3 font-bold">{t.civilTitle}</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
            {disciplines.map((discipline) => {
              const items = civil.filter((c) => c.discipline === discipline);
              if (items.length === 0) return null;
              return (
                <div key={discipline} className="card-lift rounded-card border border-border bg-background p-6 shadow-card">
                  <h3 className="text-[13px] font-semibold uppercase tracking-wider text-accent-strong">{t.disciplines[discipline]}</h3>
                  <ul className="mt-3 divide-y divide-border">
                    {items.map((c) => (
                      <li key={c.name} className="flex items-center gap-2.5 py-2.5 font-medium"><span aria-hidden className="size-1.5 shrink-0 rounded-full bg-accent" />{t.civil[c.name] ?? c.name}</li>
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
          <h2 id="quantity-title" className="text-h3 mb-5 font-bold">{t.quantityTitle}</h2>
          <CalculatorGrid items={quantity} t={t} />
        </section>
      )}

      {planned.length > 0 && (
        <section aria-labelledby="planned-title" className="mt-12">
          <h2 id="planned-title" className="text-h3 font-bold">{t.comingSoon}</h2>
          <p className="mt-1 text-muted">{t.comingSoonNote}</p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {planned.map((name) => (
              <li key={name} className="flex items-center gap-3 rounded-card border border-dashed border-brand/30 bg-background p-4 font-medium transition-colors hover:border-brand/60">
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
