import { Check, Minus } from "lucide-react";
import type { Metadata } from "next";
import { FAQ } from "@/components/home/FAQ";
import { PageHero } from "@/components/shared/PageHero";
import { PricingCards } from "@/components/shared/PricingCards";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { pricingFaqs } from "@/data/faq";
import { comparison } from "@/data/pricing";
import { siteConfig } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Pricing — ₹49 Monthly or ₹499 Yearly | BernBuild",
  description: "BernBuild has a free tier. BernBuild Pro on Android costs ₹49 per month or ₹499 per year and adds cloud backup, sync and the Document Library.",
  path: "/pricing",
});

function Mark({ on }: { on: boolean }) {
  return (
    <>
      {on ? <Check aria-hidden className="mx-auto size-5 text-primary" /> : <Minus aria-hidden className="mx-auto size-5 text-muted" />}
      <span className="sr-only">{on ? "Included" : "Not included"}</span>
    </>
  );
}

export default function PricingPage() {
  return (
    <>
      <PageHero eyebrow="Pricing" title="Simple, clear subscription pricing" description={`Use the free tier, or subscribe to ${siteConfig.proName} on Android for cloud backup and your document library.`} />
      <Section tone="surface">
        <h2 className="sr-only">Plans</h2>
        <PricingCards />
        <p className="mx-auto mt-6 max-w-2xl text-center text-sm text-muted">
          Subscriptions renew automatically at the same interval until cancelled. Cancel through Google Play before the renewal date. The price shown by Google Play at checkout applies.
        </p>
      </Section>
      <Section>
        <SectionHeading title="Free and Pro compared" />
        <div className="mx-auto mt-10 max-w-3xl overflow-hidden rounded-card border border-border">
          <table className="w-full table-fixed text-sm sm:text-base">
            <caption className="sr-only">Features included in the Free tier and BernBuild Pro</caption>
            <thead className="bg-primary text-white">
              <tr>
                <th scope="col" className="w-1/2 p-4 text-left">Feature</th>
                <th scope="col" className="p-4">Free</th>
                <th scope="col" className="p-4">Pro</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.label} className="border-t border-border">
                  <th scope="row" className="p-4 text-left font-medium">{row.label}</th>
                  <td className="p-4"><Mark on={row.free} /></td>
                  <td className="p-4"><Mark on={row.pro} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
      <FAQ items={pricingFaqs} title="Subscription FAQ" />
    </>
  );
}
