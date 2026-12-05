import { ArrowLeftRight, Box, BrickWall, Coins, Columns3, Frame, Grid2x2, Layers, ListOrdered, PaintRoller, Paintbrush, Shovel, TrendingUp } from "lucide-react";
import type { Calculator, CivilCalculator, CivilDiscipline } from "@/types/calculator";

const inApp = { availableOn: "app", status: "available" } as const;

/** Quantity calculators and tools. Text: dictionaries/*.ts → calculators.items[id]. */
export const calculators: Calculator[] = [
  { id: "concrete-volume", category: "concrete", icon: Box, ...inApp },
  { id: "brick-masonry", category: "masonry", icon: BrickWall, ...inApp },
  { id: "rebar-weight", category: "steel", icon: Layers, ...inApp },
  { id: "wall-plastering", category: "finishes", icon: PaintRoller, ...inApp },
  { id: "floor-tiles", category: "finishes", icon: Grid2x2, ...inApp },
  { id: "paint-primer", category: "finishes", icon: Paintbrush, ...inApp },
  { id: "excavation-filling", category: "earthwork", icon: Shovel, ...inApp },
  { id: "unit-converter", category: "conversions", icon: ArrowLeftRight, ...inApp },
  { id: "formwork", category: "concrete", icon: Frame, ...inApp },
  { id: "staircase", category: "concrete", icon: TrendingUp, ...inApp },
  { id: "rcc-column-footing", category: "concrete", icon: Columns3, ...inApp },
  { id: "bbs", category: "steel", icon: ListOrdered, ...inApp },
  { id: "currency-converter", category: "conversions", icon: Coins, ...inApp },
];

export const disciplines: CivilDiscipline[] = ["structural", "geotechnical", "transportation", "water", "surveying"];

export const civilCalculators: CivilCalculator[] = [
  { name: "Beam Design", discipline: "structural" },
  { name: "Column Design", discipline: "structural" },
  { name: "Slab Design", discipline: "structural" },
  { name: "Footing Design", discipline: "structural" },
  { name: "Soil Bearing Capacity", discipline: "geotechnical" },
  { name: "Soil Compaction", discipline: "geotechnical" },
  { name: "Consolidation Settlement", discipline: "geotechnical" },
  { name: "Slope Stability", discipline: "geotechnical" },
  { name: "Pile Capacity", discipline: "geotechnical" },
  { name: "Flexible Pavement Design", discipline: "transportation" },
  { name: "Culvert Hydraulic Design", discipline: "transportation" },
  { name: "Sewer Network Design", discipline: "transportation" },
  { name: "Water Distribution Network", discipline: "transportation" },
  { name: "Highway Geometric Design", discipline: "transportation" },
  { name: "Open Channel Hydraulic Design", discipline: "water" },
  { name: "Stormwater Drainage Design", discipline: "water" },
  { name: "Rainwater Harvesting", discipline: "water" },
  { name: "Septic Tank & Soak Pit", discipline: "water" },
  { name: "Irrigation Water Requirement", discipline: "water" },
  { name: "Traverse Survey & Coordinate Adjustment", discipline: "surveying" },
  { name: "Level Book & Reduced Level", discipline: "surveying" },
  { name: "Contour & Grid Volume", discipline: "surveying" },
  { name: "Construction BOQ & Rate Analysis", discipline: "surveying" },
  { name: "Construction Project Duration & Productivity", discipline: "surveying" },
];
