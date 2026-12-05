export const SPLASH_KEY = "bb-splash";
export const THEME_KEY = "bb-theme";

/**
 * Runs in <head> before the first paint:
 * 1. applies the saved light/dark theme, or the device setting, so the page never flashes the wrong colours;
 * 2. switches the splash screen on for the first page of a browser session.
 */
export const headScript =
  `try{var d=document.documentElement,t=localStorage.getItem("${THEME_KEY}");` +
  `if(t!=="dark"&&t!=="light")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";d.dataset.theme=t}catch(e){}` +
  `try{if(!sessionStorage.getItem("${SPLASH_KEY}")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)` +
  `document.documentElement.dataset.splash="on"}catch(e){}`;
