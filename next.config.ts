import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(),
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
      // Importing an image gives its URL, and a shader gives its source text.
      "*.{png,jpg,jpeg}": { type: "asset" },
      "*.glsl": { type: "text" },
    },
  },
};

export default nextConfig;
