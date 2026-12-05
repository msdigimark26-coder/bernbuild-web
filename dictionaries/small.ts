import type { Locale } from "@/lib/i18n";

/**
 * Text for screens that cannot receive the page language as a prop (404 and error pages are
 * client components chosen by Next.js). Kept tiny so it can ship to the browser.
 */
export const smallText: Record<Locale, { notFound: { title: string; text: string; back: string }; error: { title: string; text: string; retry: string } }> = {
  en: {
    notFound: { title: "Page not found", text: "That address does not match any page on this site.", back: "Back to home" },
    error: { title: "Something went wrong", text: "Please try again.", retry: "Try again" },
  },
  ta: {
    notFound: { title: "பக்கம் கிடைக்கவில்லை", text: "அந்த முகவரி இந்தத் தளத்தின் எந்தப் பக்கத்துடனும் பொருந்தவில்லை.", back: "முகப்புக்குத் திரும்பு" },
    error: { title: "ஏதோ தவறு நடந்தது", text: "மீண்டும் முயலுங்கள்.", retry: "மீண்டும் முயல்" },
  },
};
