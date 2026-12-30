import type { Metadata } from "next";
import Link from "next/link";
import { blog, posts, readingTime } from "@/blog-content";
import Animations from "@/components/landing/Animations";
import { serviceScenes } from "@/components/landing/ServiceScenes";
import JsonLd from "@/components/landing/JsonLd";
import Notes from "@/components/landing/Notes";
import { Closing, Header } from "@/components/landing/shared";
import { breadcrumbs, itemList, seo, site, webPage } from "@/seo";

export const metadata: Metadata = seo({
  title: "Website and Shopify Guides | Code Clover Blog",
  description: "Short, practical guides for business owners: how to plan a website, choose Shopify, speed up a slow site and look after it once it is live.",
  path: "/blog",
});

export default function BlogPage() {
  const [first, ...rest] = posts;
  return (
    <>
      <JsonLd items={[breadcrumbs([["Home", "/"], ["Blog", "/blog"]]), webPage("CollectionPage", "Website and Shopify guides", "/blog", { mainEntity: itemList(posts.map((p) => ({ name: p.title, url: `${site}/blog/${p.slug}` }))) })]} />
      <Animations />
      <Header pills />
      <main>
        <section className="px-5 pt-32 pb-16 lg:px-[5.4vw] lg:pt-[9.5rem] lg:pb-[7rem]">
          <div className="lg:flex lg:items-end lg:justify-between">
            <h1 className="display">{blog.title.map((l) => <span key={l} className="block">{l} </span>)}</h1>
            <p className="mt-6 max-w-[25rem] text-base leading-normal font-medium lg:mt-0 lg:mb-3 lg:text-[1.25rem]">{blog.text}</p>
          </div>
          <Link href={`/blog/${first.slug}`} className="group mt-10 grid overflow-hidden rounded-[2rem] bg-leaf outline-offset-8 lg:mt-[3.2rem] lg:min-h-[32rem] lg:grid-cols-2 lg:rounded-[3rem]">
            <div className="grid place-items-center p-8 lg:order-2 lg:p-[3rem]">
              <svg aria-hidden viewBox="0 0 420 340" className="w-full max-w-lg overflow-visible transition-transform duration-700 ease-out group-hover:-rotate-2 group-hover:scale-[1.04] lg:max-w-[36rem]">{serviceScenes[first.scene].art}</svg>
            </div>
            <div className="flex flex-col p-7 pt-0 lg:p-[3.4rem]">
              <p className="text-base font-medium lg:text-[1.15rem]">{first.topic}, {readingTime(first)}</p>
              <h2 className="mt-4 text-3xl leading-[1.05] font-medium tracking-tight lg:mt-auto lg:text-[3.7rem]">{first.title}</h2>
              <p className="mt-4 max-w-[32rem] text-base leading-normal font-medium lg:mt-[1.5rem] lg:text-[1.25rem]">{first.summary}</p>
            </div>
          </Link>
        </section>

        <section aria-label="More guides" className="bg-white px-5 py-10 lg:px-[5.4vw] lg:py-[5rem]">
          <ul>
            {rest.map((p) => {
              const { art, panel } = serviceScenes[p.scene];
              return (
                <li key={p.slug} className="border-b border-black/15 last:border-0">
                  <Link href={`/blog/${p.slug}`} className="group grid items-center gap-5 py-8 sm:grid-cols-[13rem_1fr] sm:gap-8 lg:grid-cols-[17rem_1fr_auto] lg:gap-[3.4rem] lg:py-[2.4rem]">
                    <span data-fade className="block">
                      <span className={`grid aspect-[5/4] place-items-center rounded-[1.6rem] p-6 transition-transform duration-500 ease-out group-hover:-rotate-3 lg:rounded-[2rem] ${panel === "bg-white" ? "bg-paper" : panel}`}>
                        <svg aria-hidden viewBox="0 0 420 340" className="w-full overflow-visible">{art}</svg>
                      </span>
                    </span>
                    <span>
                      <span className="block text-base font-medium text-ink/65 lg:text-[1.15rem]">{p.topic}, {readingTime(p)}</span>
                      <h2 className="mt-2 text-2xl leading-[1.1] font-medium tracking-tight lg:mt-[0.7rem] lg:max-w-[40rem] lg:text-[2.6rem]">{p.title}</h2>
                      <span className="mt-3 block max-w-[38rem] text-base leading-normal font-medium lg:text-[1.15rem]">{p.summary}</span>
                    </span>
                    <span aria-hidden className="hidden size-[4.4rem] place-items-center rounded-full bg-paper transition-colors duration-300 group-hover:bg-leaf lg:grid">
                      <svg viewBox="0 0 16 16" className="size-6 fill-none stroke-ink stroke-[1.3] transition-transform duration-300 group-hover:translate-x-1"><path d="M2 8h12M9 3l5 5-5 5" /></svg>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
        <Notes {...blog.notes} />
        <Closing {...blog.closing} />
      </main>
    </>
  );
}
