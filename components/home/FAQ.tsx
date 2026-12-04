import { faqSchema, JsonLd } from "@/components/shared/JsonLd";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FaqAccordion } from "@/components/ui/accordion";
import type { Faq } from "@/data/faq";

export function FAQ({ items, title = "Frequently asked questions" }: { items: Faq[]; title?: string }) {
  return (
    <Section tone="surface">
      <JsonLd data={faqSchema(items)} />
      <SectionHeading title={title} />
      <div className="mx-auto mt-10 max-w-3xl">
        <FaqAccordion items={items} />
      </div>
    </Section>
  );
}
