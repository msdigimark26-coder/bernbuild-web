import { PoweredBy } from "@/components/shared/PoweredBy";
import { Container } from "@/components/shared/Section";

export function PoweredByBand() {
  return (
    <section aria-label="Powered by" className="border-y border-border bg-surface py-4">
      <Container className="flex justify-center text-sm">
        <PoweredBy location="home_band" className="font-medium text-primary" />
      </Container>
    </section>
  );
}
