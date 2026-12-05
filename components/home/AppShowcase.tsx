import { PhoneMockup } from "@/components/shared/PhoneMockup";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import type { Dictionary } from "@/dictionaries";

const sources = ["/screenshots/home-screen.webp", "/screenshots/calculators-screen.webp", "/screenshots/projects-screen.webp"];

export function AppShowcase({ t }: { t: Dictionary }) {
  const s = t.home.showcase;
  return (
    <Section tone="surface">
      <SectionHeading eyebrow={s.eyebrow} title={s.title} />
      <ul tabIndex={0} aria-label={s.label} className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 md:grid md:grid-cols-3 md:overflow-visible lg:gap-10">
        {sources.map((src, i) => (
          <li key={src} className="w-60 shrink-0 snap-center text-center lg:w-auto">
            <PhoneMockup src={src} alt={s.screens[i]?.alt ?? ""} className="mx-auto shadow-card" />
            <p className="mt-4 text-sm font-semibold">{s.screens[i]?.caption}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
