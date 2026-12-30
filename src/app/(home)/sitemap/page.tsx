import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/blog-content";
import JsonLd from "@/components/landing/JsonLd";
import { Footer, Header } from "@/components/landing/shared";
import { content } from "@/content";
import { cases } from "@/pages-content";
import { breadcrumbs, seo } from "@/seo";

export const metadata: Metadata = seo({
  title: "Sitemap: Every Page in One Place | Code Clover",
  description: "Find any page on the Code Clover website: services, finished projects, contact details and every guide about website cost, Shopify, redesign and speed.",
  path: "/sitemap",
});

const groups = [
  { name: "Main pages", links: [{ label: "Home", href: "/" }, ...content.nav.links] },
  { name: "Projects", links: cases.map((c) => ({ label: c.name, href: `/project/${c.id}` })) },
  { name: "Guides", links: posts.map((p) => ({ label: p.title, href: `/blog/${p.slug}` })) },
];

export default function SitemapPage() {
  return (
    <>
      <JsonLd items={[breadcrumbs([["Home", "/"], ["Sitemap", "/sitemap"]])]} />
      <Header pills />
      <main className="flex min-h-svh flex-col px-5 pt-32 lg:px-[5.4vw] lg:pt-[9.5rem]">
        <h1 className="display">Sitemap</h1>
        <div className="mt-10 mb-20 lg:mt-[3.2rem] lg:mb-[7rem]">
          {groups.map((g) => (
            <section key={g.name} className="border-t border-black/15 py-8 lg:grid lg:grid-cols-[1fr_44rem] lg:gap-[4rem] lg:py-[2.6rem]">
              <h2 className="text-2xl leading-tight font-medium tracking-tight lg:text-[2.1rem]">{g.name}</h2>
              <ul className="mt-4 grid gap-1 lg:mt-0">
                {g.links.map((l) => <li key={l.href}><Link href={l.href} className="inline-block py-1.5 text-[1.1rem] leading-snug font-medium underline-offset-4 hover:underline lg:text-[1.3rem]">{l.label}</Link></li>)}
              </ul>
            </section>
          ))}
        </div>
        <Footer />
      </main>
    </>
  );
}
