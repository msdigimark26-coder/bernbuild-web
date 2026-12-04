import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/constants";

export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#173D32", color: "#ffffff" }}>
        <div style={{ fontSize: 40, color: "#ffa366" }}>{siteConfig.name}</div>
        <div style={{ fontSize: 86, fontWeight: 700, marginTop: 24 }}>Build Smarter.</div>
        <div style={{ fontSize: 86, fontWeight: 700, color: "#8fd0b5" }}>Calculate Better.</div>
        <div style={{ width: 520, height: 4, background: "#f07832", marginTop: 28 }} />
        <div style={{ fontSize: 34, marginTop: 28 }}>{siteConfig.tagline}</div>
      </div>
    ),
    size,
  );
}
