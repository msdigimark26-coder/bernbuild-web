import { Check, Gift } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { Dictionary } from "@/dictionaries";
import { plans, proBenefits } from "@/data/pricing";
import { siteConfig } from "@/lib/constants";
import { fmt, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { DownloadButton } from "./DownloadButton";

const price = (id: (typeof plans)[number]["id"]) => plans.find((p) => p.id === id)?.price ?? "";

/** Launch offer banner plus the Pro plan cards. Used on the home page and /pricing. */
export function PricingCards({ t, lang }: { t: Dictionary; lang: Locale }) {
  const p = t.pricing;
  return (
    <div className="mx-auto max-w-5xl">
      <div className="relative overflow-hidden rounded-hero bg-linear-to-br from-accent via-accent to-accent-soft p-6 text-primary-dark shadow-glow sm:p-10">
        <span aria-hidden className="pointer-events-none absolute inset-0 opacity-60 [background-size:2rem_2rem] [background-image:linear-gradient(rgb(13_40_33/0.07)_1px,transparent_1px),linear-gradient(90deg,rgb(13_40_33/0.07)_1px,transparent_1px)]" />
        <div className="relative flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
          <span className="grid size-16 shrink-0 place-items-center rounded-full bg-primary-dark text-accent shadow-raised ring-4 ring-white/30" aria-hidden>
            <Gift className="size-7" />
          </span>
          <div className="min-w-0">
            <p className="text-[13px] font-bold uppercase tracking-widest">{p.trial.eyebrow}</p>
            <p className="mt-1 text-h2 font-extrabold uppercase leading-tight tracking-tight">{p.trial.title}</p>
            <p className="mt-2 max-w-3xl font-medium">
              {fmt(p.trial.body, { pro: siteConfig.proName, monthly: price("monthly"), yearly: price("yearly") })}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {plans.map((plan) => {
          const text = p.plans[plan.id];
          return (
            <Card key={plan.id} className={cn("card-lift flex flex-col text-foreground", plan.highlighted && "border-2 border-brand shadow-hover ring-4 ring-primary-light")}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-bold">{text.name}</h3>
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full bg-accent px-3 py-1 text-[13px] font-bold text-primary-dark">{p.trial.ribbon}</span>
                  {plan.highlighted && <span className="rounded-full bg-primary-light px-3 py-1 text-[13px] font-semibold text-brand">{p.bestValue}</span>}
                </div>
              </div>
              <p className="mt-4 text-sm font-semibold text-brand">{p.trial.then}</p>
              <p className="mt-1">
                <span className="text-h1 font-bold">{plan.price}</span> <span className="text-muted">{text.period}</span>
              </p>
              <p className="mt-3 text-sm text-muted">{text.detail}</p>
              <ul className="my-6 space-y-2.5">
                {proBenefits.map((row) => (
                  <li key={row} className="flex items-center gap-2.5">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary-light text-brand"><Check aria-hidden className="size-3.5" /></span>
                    {p.rows[row]}
                  </li>
                ))}
              </ul>
              <DownloadButton label={p.getApp} lang={lang} location={`pricing_${plan.id}`} variant={plan.highlighted ? "primary" : "outline"} className="mt-auto w-full" />
            </Card>
          );
        })}
      </div>
    </div>
  );
}
