import Link from "next/link";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/constants";
import { ContourLines } from "./ContourLines";
import { DownloadButton } from "./DownloadButton";
import { Container } from "./Section";

export function CTA({ id }: { id?: string }) {
  const live = Boolean(siteConfig.playStoreUrl);
  return (
    <section id={id} className="bg-background py-16 sm:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-hero bg-primary-dark bg-blueprint px-6 py-14 text-center text-white sm:px-12">
          <ContourLines />
          <div className="relative">
            <h2 className="text-h2 font-bold text-balance">{siteConfig.tagline}</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">
              {live
                ? "Get BernBuild on Google Play and take your calculations to site."
                : "BernBuild for Android is not yet publicly listed on Google Play. The download link will appear here once it is."}
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              {live ? (
                <DownloadButton label="Download BernBuild" location="final_cta" size="lg" />
              ) : (
                <Button asChild variant="accent" size="lg">
                  <Link href="/contact?subject=App%20availability">Ask about availability</Link>
                </Button>
              )}
              <Button asChild variant="onDark" size="lg">
                <Link href="/features">Explore Features</Link>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
