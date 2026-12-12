import { PoweredBy } from "@/components/shared/PoweredBy";
import { Container } from "@/components/shared/Section";
import type { Dictionary } from "@/dictionaries";

export function PoweredByBand({ t }: { t: Dictionary }) {
  return (
    <section aria-label={t.poweredBy.template.replace("{name}", "").trim()} className="border-y border-border bg-surface py-5">
      <Container className="flex justify-center text-sm">
        <PoweredBy location="home_band" template={t.poweredBy.template} opensLabel={t.common.opensNewTab} className="chip border border-border bg-background font-medium text-brand shadow-card transition-transform hover:-translate-y-0.5" />
      </Container>
    </section>
  );
}
