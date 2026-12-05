import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { Dictionary } from "@/dictionaries";
import { siteConfig } from "@/lib/constants";
import { localePath, type Locale } from "@/lib/i18n";
import { ContourLines } from "./ContourLines";
import { DownloadButton } from "./DownloadButton";
import { Container } from "./Section";

export function CTA({ id, t, lang }: { id?: string; t: Dictionary; lang: Locale }) {
  const live = Boolean(siteConfig.playStoreUrl);
  return (
    <section id={id} className="bg-background py-16 sm:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-hero bg-primary-dark bg-blueprint px-6 py-14 text-center text-white sm:px-12">
          <ContourLines />
          <div className="relative">
            <h2 className="text-h2 font-bold text-balance">{t.meta.tagline}</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">{live ? t.cta.liveText : t.cta.notLiveText}</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              {live ? (
                <DownloadButton label={t.common.downloadBernBuild} lang={lang} location="final_cta" size="lg" />
              ) : (
                <Button asChild variant="accent" size="lg">
                  <Link href={`${localePath(lang, "/contact")}?subject=${encodeURIComponent(t.cta.askSubject)}`}>{t.cta.ask}</Link>
                </Button>
              )}
              <Button asChild variant="onDark" size="lg">
                <Link href={localePath(lang, "/features")}>{t.common.exploreFeatures}</Link>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
