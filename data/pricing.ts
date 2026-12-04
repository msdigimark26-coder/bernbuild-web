export const plans = [
  {
    id: "monthly",
    name: "Pro Monthly",
    price: "₹49",
    period: "per month",
    detail: "Billed every month. Renews automatically until cancelled.",
    highlighted: false,
  },
  {
    id: "yearly",
    name: "Pro Yearly",
    price: "₹499",
    period: "per year",
    detail: "Billed once a year, ₹89 less than twelve monthly payments. Renews automatically until cancelled.",
    highlighted: true,
  },
] as const;

export const proBenefits = ["Cloud Backup", "Cloud sync across devices", "Document Library"];

export const comparison: { label: string; free: boolean; pro: boolean }[] = [
  { label: "Quantity calculators", free: true, pro: true },
  { label: "Offline project folders and local storage", free: true, pro: true },
  { label: "Cloud Backup", free: false, pro: true },
  { label: "Cloud sync across devices", free: false, pro: true },
  { label: "Document Library", free: false, pro: true },
];
