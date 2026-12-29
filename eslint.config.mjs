import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Demo code, and the older pages that predate this setup.
    "for ai/**",
    "puppeteer_debug/**",
    "src/{Experience,animations,assets,data,gallery,hooks,layout,navigation,sections,three,utils,views}/**",
    "src/components/{DepthGallery,home,infinite-canvas-hero,ui}/**",
  ]),
]);

export default eslintConfig;
