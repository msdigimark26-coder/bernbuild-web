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
    document.documentElement.dataset.theme = next;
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
        "inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-button border border-border text-foreground hover:bg-surface",
        showLabel && "w-full justify-start px-3 font-medium",
        className,
      )}
    >
      <Icon aria-hidden className="size-5" />
      {showLabel && <span>{isDark ? labels.light : labels.dark}</span>}
    </button>
  );
}
