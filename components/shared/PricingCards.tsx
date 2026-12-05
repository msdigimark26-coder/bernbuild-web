import { Check } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { Dictionary } from "@/dictionaries";
import { plans, proBenefits } from "@/data/pricing";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { DownloadButton } from "./DownloadButton";

export function PricingCards({ t, lang }: { t: Dictionary; lang: Locale }) {
  const p = t.pricing;
  return (
    <div className="mx-auto grid max-w-3xl gap-5 md:grid-cols-2">
      {plans.map((plan) => {
        const text = p.plans[plan.id];
        return (
          <Card key={plan.id} className={cn("flex flex-col text-foreground", plan.highlighted && "border-2 border-brand")}>
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-lg font-bold">{text.name}</h3>
              {plan.highlighted && <span className="rounded-full bg-primary-light px-3 py-1 text-[13px] font-semibold text-brand">{p.bestValue}</span>}
            </div>
            <p className="mt-4">
              <span className="text-h1 font-bold">{plan.price}</span> <span className="text-muted">{text.period}</span>
            </p>
            <p className="mt-3 text-sm text-muted">{text.detail}</p>
            <ul className="my-6 space-y-2.5">
              {proBenefits.map((row) => (
                <li key={row} className="flex items-center gap-2.5">
                  <Check aria-hidden className="size-4 shrink-0 text-brand" />
                  {p.rows[row]}
                </li>
              ))}
            </ul>
            <DownloadButton label={p.getApp} lang={lang} location={`pricing_${plan.id}`} variant={plan.highlighted ? "primary" : "outline"} className="mt-auto" />
          </Card>
        );
      })}
    </div>
  );
}
