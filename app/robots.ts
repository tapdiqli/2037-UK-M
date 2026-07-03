import type { MetadataRoute } from "next";
import { flightConfig } from "@/engine/config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${flightConfig.url}/sitemap.xml`,
  };
}
