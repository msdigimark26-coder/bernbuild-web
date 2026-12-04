import { cn } from "@/lib/utils";
import { DimensionLine } from "./DimensionLine";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  onDark = false,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  onDark?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p className={cn("mb-4 inline-block min-w-48", onDark ? "text-accent-soft" : "text-accent-strong")}>
          <DimensionLine label={eyebrow} />
        </p>
      )}
      <h2 className="text-h2 font-bold text-balance">{title}</h2>
      {description && <p className={cn("mt-4 text-lg", onDark ? "text-white/80" : "text-muted")}>{description}</p>}
    </div>
  );
}
