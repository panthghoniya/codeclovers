import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/blog-content";
import JsonLd from "@/components/landing/JsonLd";
import { Footer, Header } from "@/components/landing/shared";
import { content } from "@/content";
import { cases } from "@/pages-content";
import { servicePages } from "@/service-pages";
import { breadcrumbs, seo } from "@/seo";

export const metadata: Metadata = seo({
  title: "Sitemap: Every Page in One Place | Code Clover",
  description: "Find any page on the Code Clover website: services, finished projects, contact details and every guide about website cost, Shopify, redesign and speed.",
  path: "/sitemap",
});

const about: Record<string, string> = {
  "/work": "Ten websites and online stores we have built, with a filter for each type of business.",
  "/services": "What we do, how a project runs from first talk to launch, and answers to common questions.",
  "/about": "Who we are, how we like to work and the partners you will talk to.",
  "/blog": "Practical guides about cost, Shopify, redesign, speed and care after launch.",
  "/contact": "Send us your idea on WhatsApp or by email, and see what happens next.",
};

const groups = [
  {
    name: "Main pages",
    links: [
      { label: "Home", href: "/", text: "A short introduction to Code Clover, our services and recent work." },
      ...content.nav.links.map((l) => ({ ...l, text: about[l.href] })),
    ],
  },
  { name: "Services", links: servicePages.map((s) => ({ label: s.name, href: `/services/${s.slug}`, text: s.seoText })) },
  { name: "Projects", links: cases.map((c) => ({ label: c.name, href: `/project/${c.id}`, text: c.text })) },
  { name: "Guides", links: posts.map((p) => ({ label: p.title, href: `/blog/${p.slug}`, text: p.summary })) },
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
              <ul className="mt-4 grid gap-5 lg:mt-0 lg:gap-[1.6rem]">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="inline-block py-1 text-[1.1rem] leading-snug font-medium underline-offset-4 hover:underline lg:text-[1.3rem]">{l.label}</Link>
                    <p className="text-base leading-normal text-ink/70 lg:text-[1.1rem]">{l.text}</p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <Footer />
      </main>
    </>
  );
}
