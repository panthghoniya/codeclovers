import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // The stylesheet is small, so it is sent inside each page instead of as extra files to wait for.
  experimental: { globalNotFound: true, inlineCss: true },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // Visitors and search engines on the old address go to the same page on our own domain.
      { source: "/:path*", has: [{ type: "host", value: "codeclovers.vercel.app" }], destination: "https://www.codeclovers.in/:path*", permanent: true },
      // Project pages used to have a number in their address.
      { source: "/project/1", destination: "/project/zolon-hardware", permanent: true },
      { source: "/project/2", destination: "/project/spirex-infoways", permanent: true },
      { source: "/project/3", destination: "/project/shapet-induction", permanent: true },
      // The Work page replaced the older 3D gallery.
      { source: "/portfolio", destination: "/work", permanent: true },
    ];
  },
  turbopack: {
    root: path.resolve(),
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
      // The older pages expect an imported image to be its URL, and a shader to be its source text.
      "src/assets/{*,3d/*,videos/*}.webp": { type: "asset" },
      "*.glsl": { type: "text" },
    },
  },
};

export default nextConfig;
