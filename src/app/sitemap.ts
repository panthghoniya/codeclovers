// The list of pages for search engines, at /sitemap.xml. New guides and projects appear by themselves.
import type { MetadataRoute } from "next";
import { posts } from "@/blog-content";
import { servicePages } from "@/service-pages";
import { cases } from "@/pages-content";
import { projects } from "@/work-content";
import { site } from "@/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const newest = posts.map((p) => p.date).sort().at(-1);
  const picture = (name: string) => projects.filter((p) => p.name === name).map((p) => site + p.image.src);
  return [
    { url: `${site}/` },
    { url: `${site}/work`, images: projects.map((p) => site + p.image.src) },
    { url: `${site}/services` },
    { url: `${site}/about` },
    { url: `${site}/blog`, lastModified: newest },
    { url: `${site}/contact` },
    { url: `${site}/sitemap` },
    ...servicePages.map((s) => ({ url: `${site}/services/${s.slug}` })),
    ...cases.map((c) => ({ url: `${site}/project/${c.id}`, images: picture(c.name) })),
    ...posts.map((p) => ({ url: `${site}/blog/${p.slug}`, lastModified: p.date })),
  ];
}
