import type { ReactNode } from "react";
import { ContourLines } from "./ContourLines";
import { DimensionLine } from "./DimensionLine";
import { Container } from "./Section";

export function PageHero({ eyebrow, title, description, children }: { eyebrow: string; title: string; description: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-primary bg-blueprint py-16 text-white sm:py-20">
      <ContourLines />
      <Container className="animate-enter relative">
        <p className="mb-4 inline-block min-w-52 text-accent-soft"><DimensionLine label={eyebrow} /></p>
        <h1 className="text-h1 max-w-3xl font-bold text-balance">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-white/80">{description}</p>
        {children && <div className="mt-8 flex flex-col gap-3 sm:flex-row">{children}</div>}
      </Container>
    </section>
  );
}
