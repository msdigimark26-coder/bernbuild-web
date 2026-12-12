import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { Dictionary } from "@/dictionaries";
import { siteConfig } from "@/lib/constants";
import { localePath, type Locale } from "@/lib/i18n";
import { ContourLines } from "./ContourLines";
import { DownloadButton } from "./DownloadButton";
import { BlueprintGrid, Container } from "./Section";

export function CTA({ id, t, lang }: { id?: string; t: Dictionary; lang: Locale }) {
  const live = Boolean(siteConfig.playStoreUrl);
  return (
    <section id={id} className="bg-background py-20 sm:py-28">
      <Container>
        <div className="bg-hero relative overflow-hidden rounded-hero px-6 py-16 text-center text-white shadow-raised ring-1 ring-white/10 sm:px-12 sm:py-24">
          <BlueprintGrid />
          <ContourLines />
          <span aria-hidden className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[36rem] -translate-x-1/2 rounded-full bg-accent/30 blur-3xl" />
          <div className="relative">
            <h2 className="text-h1 mx-auto max-w-3xl font-extrabold text-balance">{t.meta.tagline}</h2>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/80">{live ? t.cta.liveText : t.cta.notLiveText}</p>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              {live ? (
                <DownloadButton label={t.common.downloadBernBuild} lang={lang} location="final_cta" size="lg" />
              ) : (
                <Button asChild variant="accent" size="lg">
                  <Link href={`${localePath(lang, "/contact")}?subject=${encodeURIComponent(t.cta.askSubject)}`}>
                    {t.cta.ask} <ArrowRight aria-hidden />
                  </Link>
                </Button>
              )}
              <Button asChild variant="onDark" size="lg">
                <Link href={localePath(lang, "/features")}>
                  {t.common.exploreFeatures} <ArrowRight aria-hidden />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
