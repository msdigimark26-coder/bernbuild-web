import { PhoneMockup } from "@/components/shared/PhoneMockup";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";

const screens = [
  { src: "/screenshots/home.webp", alt: "BernBuild home screen", caption: "Home" },
  { src: "/screenshots/units-tools.webp", alt: "Units, converters and measurement tools", caption: "Converters and tools" },
  { src: "/screenshots/projects.webp", alt: "Projects and takeoffs with a sample project", caption: "Projects" },
  { src: "/screenshots/steel.webp", alt: "Rebar steel weight calculator listing", caption: "Steel" },
];

export function AppShowcase() {
  return (
    <Section tone="surface">
      <SectionHeading eyebrow="Inside the app" title="Real BernBuild screens" />
      <ul tabIndex={0} aria-label="App screenshots" className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 lg:grid lg:grid-cols-4 lg:overflow-visible">
        {screens.map((s) => (
          <li key={s.src} className="w-60 shrink-0 snap-center text-center lg:w-auto">
            <PhoneMockup src={s.src} alt={s.alt} className="mx-auto shadow-card" />
            <p className="mt-4 text-sm font-semibold">{s.caption}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
