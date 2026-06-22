import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.name} - ${siteConfig.zhName}`,
    short_name: siteConfig.zhName,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0f2f5f",
    icons: [
      {
        src: "/logo.svg",
        sizes: "128x128",
        type: "image/svg+xml"
      }
    ]
  };
}
