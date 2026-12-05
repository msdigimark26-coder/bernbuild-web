import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { ContourLines } from "@/components/shared/ContourLines";
import { DimensionLine } from "@/components/shared/DimensionLine";
import { DownloadButton } from "@/components/shared/DownloadButton";
import { PhoneMockup } from "@/components/shared/PhoneMockup";
import { Container } from "@/components/shared/Section";
import { Button } from "@/components/ui/button";
import type { Dictionary } from "@/dictionaries";
import { localePath, type Locale } from "@/lib/i18n";

export function Hero({ t, lang }: { t: Dictionary; lang: Locale }) {
  const h = t.home.hero;
  return (
    <section className="relative overflow-hidden bg-primary bg-blueprint text-white">
      <ContourLines />
      <Container className="relative grid items-center gap-14 py-14 sm:py-20 lg:grid-cols-[1.25fr_1fr]">
        <div className="animate-enter min-w-0">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent-soft">{t.meta.tagline}</p>
          <h1 className="text-hero mt-4 font-bold">
            {h.title1} <span className="block text-mint">{h.title2}</span>
          </h1>
          <DimensionLine animate className="mt-5 max-w-md text-accent" />
          <p className="mt-6 max-w-xl text-lg text-white/85">{h.lead}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <DownloadButton label={t.common.downloadBernBuild} lang={lang} location="hero" size="lg" />
            <Button asChild variant="onDark" size="lg">
              <Link href={localePath(lang, "/features")}>
                {t.common.exploreFeatures} <ArrowRight aria-hidden />
              </Link>
            </Button>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/80">
            {h.checks.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check aria-hidden className="size-4 text-accent-soft" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative mx-auto flex w-full max-w-md justify-center">
          <div className="absolute right-0 top-10 hidden w-56 rotate-6 opacity-70 sm:block" aria-hidden>
            <PhoneMockup src="/screenshots/projects-screen.webp" alt="" />
          </div>
          <div className="animate-float relative flex w-full justify-center sm:-translate-x-10">
            <PhoneMockup src="/screenshots/home-screen.webp" alt={h.phoneAlt} priority />
          </div>
        </div>
      </Container>
    </section>
  );
}
