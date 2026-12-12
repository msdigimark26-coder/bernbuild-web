"use client";

import { useEffect } from "react";
import { siteConfig } from "@/lib/constants";

/**
 * Deterrent against casual copying of the site's design. It cannot stop a determined person:
 * everything a browser shows can be saved by other means. What it does, in production only:
 * - blocks the right-click menu (except inside form fields, so paste still works);
 * - blocks the shortcuts for view source, developer tools and "save page";
 * - stops pictures being dragged out of the page.
 * Selecting and copying text is left alone: visitors need the support email and the legal text.
 */
export function CopyGuard() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;

    const isField = (target: EventTarget | null) =>
      target instanceof Element && Boolean(target.closest("input, textarea, select, [contenteditable='true']"));

    const onContextMenu = (event: MouseEvent) => {
      if (!isField(event.target)) event.preventDefault();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      const mod = event.ctrlKey || event.metaKey;
      const devtools = (mod && event.shiftKey && ["i", "j", "c"].includes(key)) || (event.metaKey && event.altKey && ["i", "j", "c"].includes(key));
      if (key === "f12" || devtools || (mod && (key === "u" || key === "s"))) event.preventDefault();
    };
    const onDragStart = (event: DragEvent) => {
      if (event.target instanceof Element && event.target.closest("img, svg, picture")) event.preventDefault();
    };

    document.addEventListener("contextmenu", onContextMenu);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("dragstart", onDragStart);
    console.info(`%c© ${new Date().getFullYear()} ${siteConfig.name}. The design and code of this site are protected by copyright.`, "font-weight:bold;color:#f07832");

    return () => {
      document.removeEventListener("contextmenu", onContextMenu);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("dragstart", onDragStart);
    };
  }, []);

  return null;
}
