import { Calculator, FileText, FolderOpen, HardDrive, Ruler } from "lucide-react";
import { Container } from "@/components/shared/Section";
import type { Dictionary } from "@/dictionaries";

const icons = [Calculator, FolderOpen, FileText, HardDrive, Ruler];

export function ProductPreview({ t }: { t: Dictionary }) {
  const c = t.home.capabilities;
  return (
    <section aria-label={c.label} className="relative z-10 -mt-px">
      <Container>
        <ul className="-mt-8 grid grid-cols-1 gap-2 rounded-hero border border-border bg-background p-3 shadow-hover min-[400px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
          {c.items.map((label, i) => {
            const Icon = icons[i] ?? Calculator;
            return (
              <li key={label} className="flex items-center gap-3 rounded-button px-3 py-3 text-sm font-semibold transition-colors hover:bg-surface">
                <span className="icon-tile-soft size-10 shrink-0">
                  <Icon aria-hidden className="size-5" />
                </span>
                {label}
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
