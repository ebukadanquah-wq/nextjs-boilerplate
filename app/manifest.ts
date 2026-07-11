import type { MetadataRoute } from "next";
import { SITE } from "@/lib/constants";

// PWA scaffold (Phase 2). TODO: add service worker + offline caching + icons.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name,
    short_name: "DQ-ENROLL",
    description: SITE.description,
    start_url: "/",
    display: "standalone",
    background_color: "#0a0a0a",
    theme_color: "#d4af37",
    icons: [
      { src: "/favicon.ico", sizes: "any", type: "image/x-icon" },
    ],
  };
}
