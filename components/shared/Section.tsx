import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Container({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-[90rem] px-4 sm:px-6 lg:px-10 2xl:px-12", className)} {...props} />;
}

/** Faded blueprint grid laid over dark sections. */
export function BlueprintGrid({ className }: { className?: string }) {
  return <span aria-hidden className={cn("bg-blueprint mask-fade pointer-events-none absolute inset-0", className)} />;
}

const tones = { white: "bg-background", surface: "bg-surface bg-wash", dark: "bg-hero text-white" };

export function Section({ className, children, tone = "white", ...props }: ComponentProps<"section"> & { tone?: keyof typeof tones }) {
  return (
    <section className={cn("relative overflow-hidden py-20 sm:py-28", tones[tone], className)} {...props}>
      {tone === "dark" && <BlueprintGrid />}
      <Container className="relative">{children}</Container>
    </section>
  );
}
