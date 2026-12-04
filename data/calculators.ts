import { ArrowLeftRight, Box, BrickWall, Coins, Columns3, Frame, Grid2x2, Layers, ListOrdered, PaintRoller, Paintbrush, Shovel, TrendingUp } from "lucide-react";
import type { Calculator, CalculatorCategory, CivilCalculator, CivilDiscipline } from "@/types/calculator";

export const categoryLabels: Record<CalculatorCategory, string> = {
  concrete: "Concrete & Slabs",
  masonry: "Bricks & Blocks",
  steel: "Reinforcement Steel",
  finishes: "Plaster & Finishes",
  conversions: "Units & Conversions",
  earthwork: "Earthwork & Filling",
};

const inApp = { availableOn: "app", status: "available" } as const;

export const calculators: Calculator[] = [
  {
    id: "concrete-volume",
    name: "Concrete Volume & Mix",
    category: "concrete",
    description: "Wet volume, cement bags, sand, aggregate and dry factor takeoff.",
    covers: ["Wet volume", "Cement bags", "Sand and aggregate", "Dry volume factor"],
    exampleUse: "Work out what to order before a slab pour.",
    icon: Box,
    ...inApp,
  },
  {
    id: "brick-masonry",
    name: "Brick & Wall Masonry",
    category: "masonry",
    description: "Modular bricks, wet and dry mortar volume, cement and sand.",
    covers: ["Modular brick quantity", "Wet and dry mortar volume", "Cement and sand"],
    exampleUse: "Estimate bricks and mortar for a new partition wall.",
    icon: BrickWall,
    ...inApp,
  },
  {
    id: "rebar-weight",
    name: "Rebar Steel Weight",
    category: "steel",
    description: "Theoretical bar weight (d²/162.2) and reinforcement takeoff.",
    covers: ["Theoretical weight by bar diameter", "Reinforcement takeoff"],
    exampleUse: "A 12 mm bar works out to 12² ÷ 162.2 ≈ 0.888 kg per metre.",
    icon: Layers,
    ...inApp,
  },
  {
    id: "wall-plastering",
    name: "Wall Plastering (1:4 / 1:6)",
    category: "finishes",
    description: "Cement and sand takeoff for internal and external wall plastering.",
    covers: ["1:4 and 1:6 mixes", "Internal and external walls", "Cement and sand quantity"],
    exampleUse: "Plan cement and sand for plastering the rooms on one floor.",
    icon: PaintRoller,
    ...inApp,
  },
  {
    id: "floor-tiles",
    name: "Floor Tiles & Wastage",
    category: "finishes",
    description: "Room area, tile count, cutting wastage and adhesive bags.",
    covers: ["Room area", "Tile count", "Cutting wastage", "Adhesive bags"],
    exampleUse: "Order enough tiles for a room, including cuts.",
    icon: Grid2x2,
    ...inApp,
  },
  {
    id: "paint-primer",
    name: "Paint & Wall Primer",
    category: "finishes",
    description: "Coverage area, coat multiplier and litre estimation.",
    covers: ["Coverage area", "Number of coats", "Litres required"],
    exampleUse: "Estimate paint for repainting a flat with two coats.",
    icon: Paintbrush,
    ...inApp,
  },
  {
    id: "excavation-filling",
    name: "Excavation & Filling",
    category: "earthwork",
    description: "Pit, trench and foundation earthwork with bulking factor.",
    covers: ["Pits", "Trenches", "Foundation earthwork", "Bulking factor"],
    exampleUse: "Size the soil to be removed from a foundation trench.",
    icon: Shovel,
    ...inApp,
  },
  {
    id: "unit-converter",
    name: "Construction Unit Converter",
    category: "conversions",
    description: "Precision civil conversion for length, area, volume and weight.",
    covers: ["Length", "Area", "Volume", "Weight"],
    exampleUse: "Convert a drawing dimension between metric and imperial.",
    icon: ArrowLeftRight,
    ...inApp,
  },
  { id: "formwork", name: "Formwork", category: "concrete", description: "Formwork quantity calculator.", icon: Frame, ...inApp },
  { id: "staircase", name: "Staircase", category: "concrete", description: "Staircase quantity calculator.", icon: TrendingUp, ...inApp },
  { id: "rcc-column-footing", name: "RCC Column & Footing", category: "concrete", description: "Quantity calculator for RCC columns and footings.", icon: Columns3, ...inApp },
  { id: "bbs", name: "BBS (Bar Bending Schedule)", category: "steel", description: "Bar bending schedule for reinforcement.", icon: ListOrdered, ...inApp },
  { id: "currency-converter", name: "Currency Converter", category: "conversions", description: "Live and offline exchange rates (Frankfurter / ECB) across 9 major currencies.", icon: Coins, ...inApp },
];

export const disciplineLabels: Record<CivilDiscipline, string> = {
  structural: "Structural Engineering",
  geotechnical: "Geotechnical Engineering",
  transportation: "Transportation & Infrastructure",
  water: "Water Resources & Environment",
  surveying: "Surveying & Site Engineering",
};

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

/** Roadmap items. Not available in the app yet. */
export const plannedCalculators = [
  "Advanced Concrete Mix Design",
  "RCC Shear Wall Design",
  "Retaining Wall Stability",
  "RCC Water-Retaining Structure Design",
];

export const expansionNote = "Coming in future updates: 100+ calculators and formulas.";
