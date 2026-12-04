import type { FeatureVisual } from "@/types/feature";
import { ArIllustration, FloorPlanIllustration, LevelIllustration, QuoteSample } from "./Illustrations";
import { PhoneMockup } from "./PhoneMockup";

export function FeatureVisualView({ visual }: { visual: FeatureVisual }) {
  switch (visual.kind) {
    case "screenshot":
      return <PhoneMockup src={visual.src} alt={visual.alt} />;
    case "ar":
      return <ArIllustration />;
    case "level":
      return <LevelIllustration />;
    case "floorplan":
      return <FloorPlanIllustration />;
    case "quote":
      return <QuoteSample />;
  }
}
