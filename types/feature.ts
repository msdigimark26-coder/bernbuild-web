import type { LucideIcon } from "lucide-react";
import type { AvailabilityStatus } from "./calculator";

export type FeatureVisual =
  | { kind: "screenshot"; src: string }
  | { kind: "ar" }
  | { kind: "level" }
  | { kind: "compass" }
  | { kind: "floorplan" }
  | { kind: "map" }
  | { kind: "backup" }
  | { kind: "quote" };

/** Structure only. Titles, descriptions and alt text are in dictionaries/ under features.items[id]. */
export interface Feature {
  id: string;
  icon: LucideIcon;
  status: AvailabilityStatus;
  visual: FeatureVisual;
  /** Shows a "New" badge. */
  isNew?: boolean;
}
