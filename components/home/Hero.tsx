import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { ContourLines } from "@/components/shared/ContourLines";
import { DimensionLine } from "@/components/shared/DimensionLine";
import { DownloadButton } from "@/components/shared/DownloadButton";
import { PhoneMockup } from "@/components/shared/PhoneMockup";
import { BlueprintGrid, Container } from "@/components/shared/Section";
import { Button } from "@/components/ui/button";
import type { Dictionary } from "@/dictionaries";
import { localePath, type Locale } from "@/lib/i18n";

export function Hero({ t, lang }: { t: Dictionary; lang: Locale }) {
  const h = t.home.hero;
  return (
    <section className="bg-hero relative overflow-hidden text-white">
      <BlueprintGrid />
      <ContourLines />
      <Container className="relative grid items-center gap-16 py-16 sm:py-24 lg:grid-cols-[1.2fr_1fr] lg:py-28">
        <div className="animate-enter min-w-0">
          <p className="chip border border-white/15 bg-white/5 uppercase tracking-wider text-accent-soft backdrop-blur-sm">
            <span aria-hidden className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-75 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            {t.meta.tagline}
          </p>
          <h1 className="text-hero mt-6 font-extrabold">
            {h.title1} <span className="text-gradient block">{h.title2}</span>
          </h1>
          <DimensionLine animate className="mt-6 max-w-md text-accent" />
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl">{h.lead}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <DownloadButton label={t.common.downloadBernBuild} lang={lang} location="hero" size="lg" />
            <Button asChild variant="onDark" size="lg">
              <Link href={localePath(lang, "/features")}>
                {t.common.exploreFeatures} <ArrowRight aria-hidden />
              </Link>
            </Button>
          </div>
          <ul className="mt-10 flex flex-wrap gap-2.5 text-sm text-white/85">
            {h.checks.map((item) => (
              <li key={item} className="chip border border-white/10 bg-white/[0.06] font-medium">
                <Check aria-hidden className="size-4 text-accent-soft" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative mx-auto flex w-full max-w-md justify-center">
          {/* Soft glow behind the phones. */}
          <span aria-hidden className="pointer-events-none absolute inset-0 grid place-items-center">
            <span className="animate-glow size-[22rem] rounded-full bg-mint/25 blur-3xl sm:size-[26rem]" />
          </span>
          <div className="absolute right-0 top-10 hidden w-56 rotate-6 opacity-60 sm:block" aria-hidden>
            <PhoneMockup src="/screenshots/projects-screen.webp" alt="" />
          </div>
          <div className="animate-float relative flex w-full justify-center sm:-translate-x-10">
            <PhoneMockup src="/screenshots/home-screen.webp" alt={h.phoneAlt} priority />
          </div>
        </div>
      </Container>
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-white/25 to-transparent" />
    </section>
  );
}
