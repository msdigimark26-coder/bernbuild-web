import { WifiOff } from "lucide-react";
import { DownloadButton } from "@/components/shared/DownloadButton";
import { Container } from "@/components/shared/Section";
import type { Dictionary } from "@/dictionaries";
import type { Locale } from "@/lib/i18n";
import { fmtNodes } from "@/lib/rich";

export function OfflineHighlight({ t, lang }: { t: Dictionary; lang: Locale }) {
  return (
    <section aria-labelledby="offline-title" className="bg-hero relative overflow-hidden border-t border-white/15 py-16 text-white sm:py-20">
      <Container className="relative">
        <p className="chip border border-white/15 bg-white/5 uppercase tracking-wider text-accent-soft">
          <WifiOff aria-hidden className="size-5" />
          {t.offline.eyebrow}
        </p>
        <h2 id="offline-title" className="text-h2 mt-4 font-bold">{t.offline.title}</h2>
        <p className="mt-4 max-w-2xl text-lg text-white/85">{t.offline.body}</p>
        <p className="mt-3 text-sm text-white/70">{t.offline.note}</p>
        <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <DownloadButton label={t.common.downloadBernBuild} lang={lang} location="features_offline" size="lg" />
          <p className="text-white/85">
            {fmtNodes(t.offline.languages, {
              english: <strong lang="en">{t.offline.english}</strong>,
              tamil: <strong lang="ta">{t.offline.tamil}</strong>,
            })}
          </p>
        </div>
      </Container>
    </section>
  );
}
