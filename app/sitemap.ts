import type { MetadataRoute } from "next";
import { flightConfig } from "@/engine/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/casinos",
    "/how-we-rate",
    "/safer-play",
    "/about",
    "/contact",
    "/terms",
    "/privacy",
  ];
  const now = new Date();
  return routes.map((r) => ({
    url: `${flightConfig.url}${r}`,
    lastModified: now,
    changeFrequency: r === "" ? "daily" : "monthly",
    priority: r === "" ? 1 : 0.7,
  }));
}
