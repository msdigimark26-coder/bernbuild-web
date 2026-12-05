import type { Dictionary } from "@/dictionaries";
import type { Locale } from "@/lib/i18n";
import type { FeatureVisual } from "@/types/feature";
import { ArIllustration, BackupIllustration, CompassIllustration, FloorPlanIllustration, LevelIllustration, MapIllustration, QuoteSample } from "./Illustrations";
import { PhoneMockup } from "./PhoneMockup";

export function FeatureVisualView({ visual, alt, t, lang }: { visual: FeatureVisual; alt?: string; t: Dictionary; lang: Locale }) {
  const i = t.illustrations;
  switch (visual.kind) {
    case "screenshot":
      return <PhoneMockup src={visual.src} alt={alt ?? ""} />;
    case "ar":
      return <ArIllustration t={i} />;
    case "level":
      return <LevelIllustration t={i} />;
    case "compass":
      return <CompassIllustration t={i} />;
    case "floorplan":
      return <FloorPlanIllustration t={i} lang={lang} />;
    case "map":
      return <MapIllustration t={i} />;
    case "backup":
      return <BackupIllustration t={i} lang={lang} />;
    case "quote":
      return <QuoteSample t={i} />;
  }
}
