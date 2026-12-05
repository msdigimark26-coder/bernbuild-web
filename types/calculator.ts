import type { LucideIcon } from "lucide-react";

export type AvailabilityStatus = "available" | "beta" | "coming-soon";

export type CalculatorCategory = "concrete" | "masonry" | "steel" | "finishes" | "conversions" | "earthwork";

/** Structure only. Names and descriptions are in dictionaries/ under calculators.items[id]. */
export interface Calculator {
  id: string;
  category: CalculatorCategory;
  icon: LucideIcon;
  availableOn: "app";
  status: AvailabilityStatus;
}

export type CivilDiscipline = "structural" | "geotechnical" | "transportation" | "water" | "surveying";

/** Listed by name only until each calculator's inputs and outputs are confirmed. */
export interface CivilCalculator {
  /** English name; also the key for translations in calculators.civil. */
  name: string;
  discipline: CivilDiscipline;
}
