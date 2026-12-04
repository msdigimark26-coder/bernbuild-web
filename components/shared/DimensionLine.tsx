import { cn } from "@/lib/utils";

/**
 * BernBuild's signature mark: an engineering dimension line with end ticks.
 * Colour follows the surrounding text.
 */
export function DimensionLine({ label, className, animate = false }: { label?: string; className?: string; animate?: boolean }) {
  const tick = <span className="h-3 w-px shrink-0 bg-current" />;
  const line = <span className={cn("h-px min-w-6 flex-1 origin-center bg-current", animate && "animate-measure")} />;
  return (
    <span className={cn("flex items-center", className)} aria-hidden={label ? undefined : true}>
      {tick}
      {line}
      {label && (
        <>
          <span className="px-3 text-[13px] font-semibold uppercase tracking-wider">{label}</span>
          {line}
        </>
      )}
      {tick}
    </span>
  );
}
