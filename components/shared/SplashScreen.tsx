"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { poweredBy, siteConfig } from "@/lib/constants";
import { ContourLines } from "./ContourLines";

const SHOW_MS = 1600;
const FADE_MS = 400;

/** Shared with the inline script in app/layout.tsx. */
export const SPLASH_KEY = "bb-splash";
export const splashInitScript = `try{if(!sessionStorage.getItem("${SPLASH_KEY}")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.splash="on"}catch(e){}`;

/**
 * Intro screen shown once per browser session.
 * The overlay is always in the HTML but hidden by CSS. A tiny script in <head> switches it on
 * before the first paint, so returning visitors, visitors without JavaScript and search engines
 * never see it or lose any page content behind it.
 */
export function SplashScreen() {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.splash !== "on") return;

    const finish = () => {
      delete root.dataset.splash;
      try {
        sessionStorage.setItem(SPLASH_KEY, "1");
      } catch {}
    };
    const leave = () => {
      setLeaving(true);
      timers.push(window.setTimeout(finish, FADE_MS));
    };
    const timers = [window.setTimeout(leave, SHOW_MS)];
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
        <p className="splash-rise mt-5 text-sm text-white/80" style={{ animationDelay: "0.5s" }}>{siteConfig.tagline}</p>
      </div>
      <p className="splash-rise absolute bottom-8 text-[13px] text-white/70" style={{ animationDelay: "0.7s" }}>
        Powered by {poweredBy.name}
      </p>
    </div>
  );
}
