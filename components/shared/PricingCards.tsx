import { Check } from "lucide-react";
import { Card } from "@/components/ui/card";
import { plans, proBenefits } from "@/data/pricing";
import { cn } from "@/lib/utils";
import { DownloadButton } from "./DownloadButton";

export function PricingCards() {
  return (
    <div className="mx-auto grid max-w-3xl gap-5 md:grid-cols-2">
      {plans.map((plan) => (
        <Card key={plan.id} className={cn("flex flex-col text-foreground", plan.highlighted && "border-2 border-primary")}>
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-lg font-bold">{plan.name}</h3>
            {plan.highlighted && <span className="rounded-full bg-primary-light px-3 py-1 text-[13px] font-semibold text-primary">Best value</span>}
          </div>
          <p className="mt-4">
            <span className="text-h1 font-bold">{plan.price}</span> <span className="text-muted">{plan.period}</span>
          </p>
          <p className="mt-3 text-sm text-muted">{plan.detail}</p>
          <ul className="my-6 space-y-2.5">
            {proBenefits.map((benefit) => (
              <li key={benefit} className="flex items-center gap-2.5">
                <Check aria-hidden className="size-4 shrink-0 text-primary" />
                {benefit}
              </li>
            ))}
          </ul>
          <DownloadButton location={`pricing_${plan.id}`} label="Get the app" variant={plan.highlighted ? "primary" : "outline"} className="mt-auto" />
        </Card>
      ))}
    </div>
  );
}
