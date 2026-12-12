import { Sparkles } from "lucide-react";

/** Small "New" label for recently added features. Dark text on orange meets contrast requirements. */
export function NewBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-linear-to-r from-accent to-accent-soft px-2.5 py-1 text-xs font-bold text-primary-dark shadow-glow">
      <Sparkles aria-hidden className="size-3.5" />
      {label}
    </span>
  );
}
