import { Calculator, FileText, FolderOpen, HardDrive, Ruler } from "lucide-react";
import { Container } from "@/components/shared/Section";
import type { Dictionary } from "@/dictionaries";

const icons = [Calculator, FolderOpen, FileText, HardDrive, Ruler];

export function ProductPreview({ t }: { t: Dictionary }) {
  const c = t.home.capabilities;
  return (
    <section aria-label={c.label} className="border-b border-border bg-surface py-6">
      <Container>
        <ul className="grid grid-cols-1 gap-4 min-[400px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
          {c.items.map((label, i) => {
            const Icon = icons[i] ?? Calculator;
            return (
              <li key={label} className="flex items-center gap-3 text-sm font-semibold">
                <Icon aria-hidden className="size-5 shrink-0 text-brand" />
                {label}
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
