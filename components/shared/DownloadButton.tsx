"use client";

import { Download } from "lucide-react";
import Link from "next/link";
import { Button, type ButtonProps } from "@/components/ui/button";
import { siteConfig } from "@/lib/constants";
import { localePath, type Locale } from "@/lib/i18n";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Links to Google Play once NEXT_PUBLIC_PLAY_STORE_URL is set. Until then it
 * leads to the availability notice on the home page, never to a made-up store link.
 */
export function DownloadButton({
  label,
  lang,
  location,
  size,
  variant = "accent",
  className,
  onNavigate,
}: {
  label: string;
  lang: Locale;
  /** Where the button sits, reported to analytics. */
  location: string;
  size?: ButtonProps["size"];
  variant?: ButtonProps["variant"];
  className?: string;
  onNavigate?: () => void;
}) {
  const url = siteConfig.playStoreUrl;
  const handleClick = () => {
    window.gtag?.("event", "download_click", { location, language: lang, store_live: Boolean(url) });
    onNavigate?.();
  };
  const content = (
    <>
      <Download aria-hidden />
      {label}
    </>
  );

  return (
    <Button asChild size={size} variant={variant} className={className}>
      {url ? (
        <a href={url} target="_blank" rel="noopener noreferrer" onClick={handleClick}>{content}</a>
      ) : (
        <Link href={`${localePath(lang, "/")}#download`} onClick={handleClick}>{content}</Link>
      )}
    </Button>
  );
}
