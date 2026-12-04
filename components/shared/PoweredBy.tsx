"use client";

import { ArrowUpRight } from "lucide-react";
import { poweredBy } from "@/lib/constants";
import { cn } from "@/lib/utils";

/**
 * Credit link to the partner company. Uses rel="noopener" only (not noreferrer),
 * so the partner can see this website as the traffic source.
 */
export function PoweredBy({ location, className, children }: { location: string; className?: string; children?: React.ReactNode }) {
  return (
    <a
      href={poweredBy.url}
      target="_blank"
      rel="noopener"
      onClick={() => window.gtag?.("event", "powered_by_click", { location })}
      className={cn("inline-flex min-h-11 items-center gap-1.5", className)}
    >
      {children ?? (
        <>
          Powered by <strong className="font-semibold underline underline-offset-4">{poweredBy.name}</strong>
          <ArrowUpRight aria-hidden className="size-4" />
          <span className="sr-only">(opens {poweredBy.site} in a new tab)</span>
        </>
      )}
    </a>
  );
}
