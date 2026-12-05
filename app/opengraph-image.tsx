import { ImageResponse } from "next/og";
import { en } from "@/dictionaries/en";
import { siteConfig } from "@/lib/constants";

// Shared by both languages. The image renderer has no Tamil font, so the card text stays in English.
export const alt = `${siteConfig.name} — ${en.meta.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#173D32", color: "#ffffff" }}>
        <div style={{ fontSize: 40, color: "#ffa366" }}>{siteConfig.name}</div>
        <div style={{ fontSize: 86, fontWeight: 700, marginTop: 24 }}>{en.home.hero.title1}</div>
        <div style={{ fontSize: 86, fontWeight: 700, color: "#8fd0b5" }}>{en.home.hero.title2}</div>
        <div style={{ width: 520, height: 4, background: "#f07832", marginTop: 28 }} />
        <div style={{ fontSize: 34, marginTop: 28 }}>{en.meta.tagline}</div>
      </div>
    ),
    size,
  );
}
