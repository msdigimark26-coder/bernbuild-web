import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const field = [
  "w-full rounded-button border border-border bg-background px-4 text-base text-foreground shadow-[0_1px_2px_rgb(13_40_33/0.04)]",
  "placeholder:text-muted transition-[border-color,box-shadow] duration-200",
  "hover:border-brand/40 focus:border-brand focus:shadow-[0_0_0_4px_rgb(143_208_181/0.35)] focus:outline-none focus-visible:outline-none",
  "aria-invalid:border-red-700",
].join(" ");

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(field, "min-h-12", className)} {...props} />;
}

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea className={cn(field, "min-h-36 py-3", className)} {...props} />;
}
