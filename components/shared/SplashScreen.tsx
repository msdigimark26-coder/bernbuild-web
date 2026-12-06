"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/constants";
import { ContourLines } from "./ContourLines";

const SHOW_MS = 1600;
const FADE_MS = 400;

/**
 * Intro screen shown when the site is opened and on every reload (any full page load).
 * Moving between pages through the menu does not show it again.
 * Skippable by any tap or key; never shown with "reduce motion".
 *
 * The overlay is always in the HTML but hidden by CSS. The script in <head> (lib/head-scripts.ts)
 * switches it on before the first paint, so visitors without JavaScript and search engines never
 * see it, and no page content is hidden behind it in the HTML.
 */
export function SplashScreen({ tagline, poweredBy }: { tagline: string; poweredBy: string }) {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.splash !== "on") return;

    const timers: number[] = [];
    const finish = () => delete root.dataset.splash;
    const leave = () => {
      setLeaving(true);
      timers.push(window.setTimeout(finish, FADE_MS));
    };
    timers.push(window.setTimeout(leave, SHOW_MS));
    const skip = () => {
      timers.forEach(clearTimeout);
      leave();
    };
    window.addEventListener("keydown", skip, { once: true });
    window.addEventListener("pointerdown", skip, { once: true });

    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pointerdown", skip);
    };
  }, []);

  return (
    <div id="splash" aria-hidden="true" data-leaving={leaving} className="splash fixed inset-0 z-[100] flex-col items-center justify-center bg-primary bg-blueprint text-white">
      <ContourLines />
      <div className="relative flex flex-col items-center px-6 text-center">
        <Image src="/logo/app-icon.png" alt="" width={96} height={96} loading="eager" className="splash-logo size-20 sm:size-24" />
        <p className="splash-rise mt-5 text-3xl font-bold tracking-tight sm:text-4xl">{siteConfig.name}</p>
        <span className="animate-measure mt-5 flex w-56 items-center text-accent sm:w-72" aria-hidden>
          <span className="h-3 w-px bg-current" />
          <span className="h-px flex-1 bg-current" />
          <span className="h-3 w-px bg-current" />
        </span>
        <p className="splash-rise mt-5 text-sm text-white/80" style={{ animationDelay: "0.5s" }}>{tagline}</p>
      </div>
      <p className="splash-rise absolute bottom-8 px-6 text-center text-[13px] text-white/70" style={{ animationDelay: "0.7s" }}>
        {poweredBy}
      </p>
    </div>
  );
}
