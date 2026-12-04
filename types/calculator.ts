import type { LucideIcon } from "lucide-react";

export type AvailabilityStatus = "available" | "beta" | "coming-soon";

export type CalculatorCategory =
  | "concrete"
  | "masonry"
  | "steel"
  | "finishes"
  | "conversions"
  | "earthwork";

export interface Calculator {
  id: string;
  name: string;
  category: CalculatorCategory;
  /** Wording taken from the app's own calculator list. */
  description: string;
  /** Only filled where the details have been confirmed. */
  covers?: string[];
  exampleUse?: string;
  icon: LucideIcon;
  availableOn: "app";
  status: AvailabilityStatus;
}

export type CivilDiscipline = "structural" | "geotechnical" | "transportation" | "water" | "surveying";

/** Listed by name only until each calculator's inputs and outputs are confirmed. */
export interface CivilCalculator {
  name: string;
  discipline: CivilDiscipline;
}
