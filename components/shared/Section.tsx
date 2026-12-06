import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Container({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-[105rem] px-4 sm:px-6 lg:px-10 2xl:px-12", className)} {...props} />;
}

const tones = { white: "bg-background", surface: "bg-surface", dark: "bg-primary bg-blueprint text-white" };

export function Section({ className, children, tone = "white", ...props }: ComponentProps<"section"> & { tone?: keyof typeof tones }) {
  return (
    <section className={cn("py-16 sm:py-24", tones[tone], className)} {...props}>
      <Container>{children}</Container>
    </section>
  );
}
