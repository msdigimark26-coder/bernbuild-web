"use client";

import { Languages } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { localePath, splitLocale, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** Links to the same page in the other language. */
export function LangSwitch({ lang, label, shortLabel, ariaLabel, className }: { lang: Locale; label: string; shortLabel: string; ariaLabel: string; className?: string }) {
  const pathname = usePathname();
  const other: Locale = lang === "en" ? "ta" : "en";
  const href = localePath(other, splitLocale(pathname ?? "/").path);

  return (
    <Link
      href={href}
      hrefLang={other}
      lang={other}
      className={cn("inline-flex min-h-11 items-center gap-1.5 rounded-full border border-border bg-background px-3.5 text-sm font-semibold text-foreground transition-[transform,background-color,border-color] duration-200 hover:border-brand/40 hover:bg-surface active:scale-95", className)}
    >
      <Languages aria-hidden className="size-4 shrink-0" />
      {/* Short label on very narrow phones so the logo keeps its space.
          The spoken name starts with the visible text, so voice control ("click EN") works. */}
      <span className="hidden min-[400px]:inline">{label}</span>
      <span className="min-[400px]:hidden">{shortLabel}</span>
      <span className="sr-only">{ariaLabel}</span>
    </Link>
  );
}
