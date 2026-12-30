import type { MetadataRoute } from "next";
import { site } from "@/seo";

// Every robot may read the site. AI robots are named so that the permission is clear.
// To keep one out, move it to a rule of its own with disallow: "/".
const aiRobots = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User", // OpenAI
  "ClaudeBot", "Claude-SearchBot", "Claude-User", // Anthropic
  "PerplexityBot", "Perplexity-User",
  "Google-Extended", // Gemini
  "Applebot-Extended", "Amazonbot", "meta-externalagent", "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }, { userAgent: aiRobots, allow: "/" }],
    sitemap: `${site}/sitemap.xml`,
  };
}
