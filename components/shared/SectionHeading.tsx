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
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p
          className={cn(
            "chip mb-5 border",
            onDark ? "border-white/15 bg-white/5 text-accent-soft" : "border-accent/25 bg-accent/8 text-accent-strong",
          )}
        >
          <DimensionLine label={eyebrow} className="min-w-40" />
        </p>
      )}
      <h2 className="text-h2 font-extrabold text-balance">{title}</h2>
      {description && <p className={cn("mt-5 text-lg leading-relaxed text-pretty", onDark ? "text-white/80" : "text-muted")}>{description}</p>}
    </div>
  );
}
