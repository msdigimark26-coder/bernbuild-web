import type { LucideIcon } from "lucide-react";
import type { AvailabilityStatus } from "./calculator";

export type FeatureVisual =
  | { kind: "screenshot"; src: string; alt: string }
  | { kind: "ar" }
  | { kind: "level" }
  | { kind: "floorplan" }
  | { kind: "quote" };

export interface Feature {
  id: string;
  title: string;
  summary: string;
  description: string;
  benefits: string[];
  useCases: string[];
  note?: string;
  /** Label for a download button under the feature. */
  cta?: string;
  icon: LucideIcon;
  status: AvailabilityStatus;
  visual: FeatureVisual;
}
