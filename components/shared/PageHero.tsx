import type { ReactNode } from "react";
import { ContourLines } from "./ContourLines";
import { DimensionLine } from "./DimensionLine";
import { BlueprintGrid, Container } from "./Section";

export function PageHero({ eyebrow, title, description, children }: { eyebrow: string; title: string; description: string; children?: ReactNode }) {
  return (
    <section className="bg-hero relative overflow-hidden py-20 text-white sm:py-28">
      <BlueprintGrid />
      <ContourLines />
      <Container className="animate-enter relative">
        <p className="chip mb-6 border border-white/15 bg-white/5 text-accent-soft backdrop-blur-sm">
          <DimensionLine label={eyebrow} className="min-w-44" />
        </p>
        <h1 className="text-h1 max-w-4xl font-extrabold text-balance">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-xl">{description}</p>
        {children && <div className="mt-10 flex flex-col gap-3 sm:flex-row">{children}</div>}
      </Container>
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-white/25 to-transparent" />
    </section>
  );
}
