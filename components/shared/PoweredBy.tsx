"use client";

import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { poweredBy } from "@/lib/constants";
import { cn } from "@/lib/utils";

/**
 * Credit link to the partner company. Uses rel="noopener" only (not noreferrer),
 * so the partner can see this website as the traffic source.
 * `template` is the translated phrase, e.g. "Powered by {name}".
 */
export function PoweredBy({
  location,
  template,
  opensLabel,
  className,
  children,
}: {
  location: string;
  template?: string;
  opensLabel: string;
  className?: string;
  children?: ReactNode;
}) {
  const [before = "", after = ""] = (template ?? "{name}").split("{name}");
  return (
    <a
      href={poweredBy.url}
      target="_blank"
      rel="noopener"
      onClick={() => window.gtag?.("event", "powered_by_click", { location })}
      className={cn("inline-flex min-h-11 flex-wrap items-center gap-x-1.5", className)}
    >
      {children ?? (
        <>
          {before.trim() && <span>{before.trim()}</span>}
          <strong className="font-semibold underline underline-offset-4">{poweredBy.name}</strong>
          {after.trim() && <span>{after.trim()}</span>}
          <ArrowUpRight aria-hidden className="size-4" />
          <span className="sr-only">{opensLabel}</span>
        </>
      )}
    </a>
  );
}
