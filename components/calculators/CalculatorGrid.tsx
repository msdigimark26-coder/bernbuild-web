import type { Dictionary } from "@/dictionaries";
import type { Calculator } from "@/types/calculator";
import { CalculatorCard } from "./CalculatorCard";

export function CalculatorGrid({ items, t }: { items: Calculator[]; t: Dictionary["calculators"] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
      {items.map((calculator) => (
        <li key={calculator.id}>
          <CalculatorCard calculator={calculator} t={t} />
        </li>
      ))}
    </ul>
  );
}
