import { Box, Calculator, CloudUpload, Compass, FileText, FolderOpen, HardDrive, Images, IndianRupee, MapPinned, PencilRuler, Ruler, ScanLine, SlidersHorizontal, SquareStack } from "lucide-react";
import type { Feature } from "@/types/feature";

const shot = (name: string) => ({ kind: "screenshot" as const, src: `/screenshots/${name}.webp` });

/** Order here is the order on the Features page. Text: dictionaries/*.ts → features.items[id]. */
export const features: Feature[] = [
  { id: "construction-calculator", icon: Calculator, status: "available", visual: shot("plaster-finishes") },
  { id: "concrete-calculator", icon: Box, status: "available", visual: shot("concrete") },
  { id: "ar-measurement", icon: Ruler, status: "available", visual: { kind: "ar" } },
  { id: "digital-level", icon: ScanLine, status: "available", visual: { kind: "level" } },
  { id: "compass", icon: Compass, status: "available", visual: { kind: "compass" }, isNew: true },
  { id: "walkplan", icon: PencilRuler, status: "available", visual: { kind: "floorplan" } },
  { id: "site-map", icon: MapPinned, status: "available", visual: { kind: "map" }, isNew: true },
  { id: "project-management", icon: FolderOpen, status: "available", visual: shot("projects-screen") },
  { id: "cloud-backup", icon: CloudUpload, status: "available", visual: { kind: "backup" }, isNew: true },
  { id: "material-estimation", icon: SquareStack, status: "available", visual: shot("rates-storage") },
  { id: "cost-estimation", icon: IndianRupee, status: "available", visual: shot("rates-storage") },
  { id: "pdf-estimates", icon: FileText, status: "available", visual: { kind: "quote" } },
  { id: "offline-first", icon: HardDrive, status: "available", visual: shot("projects-screen") },
  { id: "site-media", icon: Images, status: "available", visual: shot("home-screen") },
  { id: "converters", icon: SlidersHorizontal, status: "available", visual: shot("units-tools") },
];

export function featureById(id: string): Feature {
  const feature = features.find((f) => f.id === id);
  if (!feature) throw new Error(`Unknown feature: ${id}`);
  return feature;
}
