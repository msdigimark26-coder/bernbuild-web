import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Register custom utilities so they are not mistaken for colours and dropped.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": ["text-hero", "text-h1", "text-h2", "text-h3"],
      "bg-image": ["bg-blueprint"],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
