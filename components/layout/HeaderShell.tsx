"use client";

import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Sticky header frame. Turns frosted with a shadow once the page scrolls,
 * and shows a thin reading-progress bar along its bottom edge.
 */
export function HeaderShell({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(y > 8);
      setProgress(max > 0 ? Math.min(1, y / max) : 0);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header
      data-scrolled={scrolled}
      className={cn(
        "sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300",
        scrolled ? "glass border-border/70 shadow-[0_8px_30px_-12px_rgb(13_40_33/0.18)]" : "border-transparent bg-background",
      )}
    >
      {children}
      <span
        aria-hidden
        className="absolute inset-x-0 bottom-[-1px] h-0.5 origin-left bg-linear-to-r from-mint via-accent to-accent-soft"
        style={{ transform: `scaleX(${progress})` }}
      />
    </header>
  );
}
