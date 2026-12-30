import type { MetadataRoute } from "next";
import { organization } from "@/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Code Clover", short_name: "Code Clover", description: organization.description,
    start_url: "/", display: "browser", background_color: "#e9e9e9", theme_color: "#94e88c",
    icons: [
      { src: "/logo/app-icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/logo/app-icon.png", sizes: "1024x1024", type: "image/png" },
    ],
  };
}
