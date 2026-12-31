// The list of pages for search engines, at /sitemap.xml. New guides and projects appear by themselves.
import type { MetadataRoute } from "next";
import { posts } from "@/blog-content";
import { servicePages } from "@/service-pages";
import { cases } from "@/pages-content";
import { projects } from "@/work-content";
import { site } from "@/seo";

// The day the text of these pages last really changed. Google trusts the dates only while they are true,
// so change one when you change that page, and never just to look fresh.
const pageDates = {
  home: "2026-12-31", work: "2026-12-30", services: "2026-12-31", about: "2026-12-30", contact: "2026-12-30", projects: "2026-12-31",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const changed = (p: (typeof posts)[number]) => p.updated ?? p.date;
  const newest = posts.map(changed).sort().at(-1);
  const picture = (name: string) => projects.filter((p) => p.name === name).map((p) => site + p.image.src);
  return [
    { url: `${site}/`, lastModified: pageDates.home },
    { url: `${site}/work`, lastModified: pageDates.work, images: projects.map((p) => site + p.image.src) },
    { url: `${site}/services`, lastModified: pageDates.services },
    { url: `${site}/about`, lastModified: pageDates.about },
    { url: `${site}/blog`, lastModified: newest },
    { url: `${site}/contact`, lastModified: pageDates.contact },
    ...servicePages.map((s) => ({ url: `${site}/services/${s.slug}`, lastModified: pageDates.services })),
    ...cases.map((c) => ({ url: `${site}/project/${c.id}`, lastModified: pageDates.projects, images: picture(c.name) })),
    ...posts.map((p) => ({ url: `${site}/blog/${p.slug}`, lastModified: changed(p) })),
  ];
}
