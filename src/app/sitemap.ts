import type { MetadataRoute } from "next";
import { posts } from "@/blog-content";
import { cases } from "@/pages-content";
import { site } from "@/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["/", "/work", "/services", "/about", "/blog", "/contact"].map((path) => ({ url: site + path })),
    ...cases.map((c) => ({ url: `${site}/project/${c.id}` })),
    ...posts.map((p) => ({ url: `${site}/blog/${p.slug}`, lastModified: p.date })),
  ];
}
