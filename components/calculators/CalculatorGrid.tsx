import type { Calculator } from "@/types/calculator";
import { CalculatorCard } from "./CalculatorCard";

export function CalculatorGrid({ items }: { items: Calculator[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((calculator) => (
        <li key={calculator.id}>
          <CalculatorCard calculator={calculator} />
        </li>
      ))}
    </ul>
  );
}
