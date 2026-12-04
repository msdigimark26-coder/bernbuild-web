import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/constants";

const paths = ["", "/features", "/calculators", "/pricing", "/about", "/contact", "/privacy", "/terms", "/content-rights"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: `${siteConfig.url}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
