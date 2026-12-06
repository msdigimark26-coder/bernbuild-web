"use client";

import { ArrowUpRight, Sparkles } from "lucide-react";
import { poweredBy } from "@/lib/constants";

const url = poweredBy.url.replace("utm_medium=powered_by", "utm_medium=floating_badge");

/**
 * "Powered by MSDIGIMARK" button that stays in the bottom-right corner while the visitor scrolls.
 * Sits below the mobile menu (z-50) and the splash screen (z-100).
 */
export function FloatingPoweredBy({ label, name, opensLabel }: { label: string; name: string; opensLabel: string }) {
  return (
    <aside aria-label={`${label} ${name}`}>
      <a
        href={url}
        target="_blank"
        rel="noopener"
        onClick={() => window.gtag?.("event", "powered_by_click", { location: "floating_badge" })}
        className="group fixed right-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 inline-flex items-center gap-2.5 rounded-full border border-accent/40 bg-[#0D2821] py-1.5 pr-3.5 pl-1.5 text-white shadow-raised transition hover:-translate-y-0.5 hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:right-6 sm:bottom-6 sm:py-2 sm:pr-4 sm:pl-2"
      >
        <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-accent text-[#0D2821] sm:size-9">
          <Sparkles className="size-4" />
        </span>
        <span className="flex flex-col leading-tight">
          <span className="text-[11px] text-white/75">{label}</span>
          <span className="text-[13px] font-extrabold tracking-wide sm:text-sm">{name}</span>
        </span>
        <ArrowUpRight aria-hidden className="size-4 text-white/70 transition group-hover:text-accent" />
        <span className="sr-only">{opensLabel}</span>
      </a>
    </aside>
  );
}
