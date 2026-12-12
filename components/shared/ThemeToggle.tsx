"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { THEME_KEY } from "@/lib/head-scripts";
import { cn } from "@/lib/utils";

type Theme = "light" | "dark";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
const getTheme = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");
// The server cannot know the visitor's theme; the icon settles right after hydration.
const getServerTheme = (): Theme | null => null;

export function ThemeToggle({
  labels,
  showLabel = false,
  className,
}: {
  labels: { toDark: string; toLight: string; dark: string; light: string };
  showLabel?: boolean;
  className?: string;
}) {
  const theme = useSyncExternalStore(subscribe, getTheme, getServerTheme);
  const isDark = theme === "dark";

  const toggle = () => {
    const next: Theme = isDark ? "light" : "dark";
    const apply = () => {
      document.documentElement.dataset.theme = next;
    };
    // Cross-fade the whole page between themes where the browser supports it.
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (doc.startViewTransition && !calm) doc.startViewTransition(apply);
    else apply();
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {}
  };

  const Icon = isDark ? Sun : Moon;
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? labels.toLight : labels.toDark}
      aria-pressed={theme === null ? undefined : isDark}
      className={cn(
        "inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-border bg-background text-foreground transition-[transform,background-color] duration-200 hover:bg-surface active:scale-95 [&_svg]:transition-transform [&_svg]:duration-500 hover:[&_svg]:rotate-[20deg]",
        showLabel && "w-full justify-start rounded-button px-4 font-medium",
        className,
      )}
    >
      <Icon aria-hidden className="size-5" />
      {showLabel && <span>{isDark ? labels.light : labels.dark}</span>}
    </button>
  );
}
