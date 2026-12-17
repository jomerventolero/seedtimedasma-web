import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Seedtime & Harvest Church International",
    short_name: "SHCI Dasma",
    description:
      "Christ-centered, Spirit-filled, and Bible-believing church community in Dasmariñas, Cavite.",
    start_url: "/",
    display: "standalone",
    background_color: "#FAF7F2",
    theme_color: "#12100E",
    icons: [
      {
        src: "/logo/shci-logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
