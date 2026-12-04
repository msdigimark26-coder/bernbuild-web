import { WifiOff } from "lucide-react";
import { DownloadButton } from "@/components/shared/DownloadButton";
import { Container } from "@/components/shared/Section";

export function OfflineHighlight() {
  return (
    <section aria-labelledby="offline-title" className="border-t border-white/20 bg-primary py-14 text-white sm:py-16">
      <Container>
        <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-accent-soft">
          <WifiOff aria-hidden className="size-5" />
          Works offline
        </p>
        <h2 id="offline-title" className="text-h2 mt-4 font-bold">No network on site? Keep working.</h2>
        <p className="mt-4 max-w-2xl text-lg text-white/85">
          Basements, new layouts and remote sites often have weak signal or none at all. BernBuild is built offline-first:
          run your calculations and keep estimates, takeoff history and custom rates on your phone. Download it while you
          are connected and take it to the site.
        </p>
        <p className="mt-3 text-sm text-white/70">Cloud backup, sync and live currency rates need an internet connection.</p>
        <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <DownloadButton label="Download BernBuild" location="features_offline" size="lg" />
          <p className="text-white/85">
            Available in <strong>English</strong> and <strong lang="ta">தமிழ்</strong> (Tamil)
          </p>
        </div>
      </Container>
    </section>
  );
}
