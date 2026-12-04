import { Calculator, FileText, FolderOpen, HardDrive, Ruler } from "lucide-react";
import { Container } from "@/components/shared/Section";

const capabilities = [
  { label: "Construction Calculations", icon: Calculator },
  { label: "Projects & Takeoff", icon: FolderOpen },
  { label: "Professional Estimates", icon: FileText },
  { label: "Offline-First Workflow", icon: HardDrive },
  { label: "Site Measurement", icon: Ruler },
];

export function ProductPreview() {
  return (
    <section aria-label="Product capabilities" className="border-b border-border bg-surface py-6">
      <Container>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {capabilities.map(({ label, icon: Icon }) => (
            <li key={label} className="flex items-center gap-3 text-sm font-semibold">
              <Icon aria-hidden className="size-5 shrink-0 text-primary" />
              {label}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
