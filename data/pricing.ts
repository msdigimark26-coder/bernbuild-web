/** Prices and plan structure. Names and wording: dictionaries/*.ts → pricing. */
export const plans = [
  { id: "monthly", price: "₹49", highlighted: false },
  { id: "yearly", price: "₹499", highlighted: true },
] as const;

export type ComparisonRow = "quantity" | "offline" | "backup" | "sync" | "library";

export const proBenefits: ComparisonRow[] = ["backup", "sync", "library"];

export const comparison: { row: ComparisonRow; free: boolean; pro: boolean }[] = [
  { row: "quantity", free: true, pro: true },
  { row: "offline", free: true, pro: true },
  { row: "backup", free: false, pro: true },
  { row: "sync", free: false, pro: true },
  { row: "library", free: false, pro: true },
];
