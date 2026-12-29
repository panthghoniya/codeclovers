import type { Metadata } from "next";
import Link from "next/link";
import { anchor, blog, posts, readingTime } from "@/blog-content";
import Animations from "@/components/landing/Animations";
import ArticleNav from "@/components/landing/ArticleNav";
import { serviceScenes } from "@/components/landing/ServiceScenes";
import JsonLd from "@/components/landing/JsonLd";
import { Closing, Header } from "@/components/landing/shared";
import { breadcrumbs, organization, seo, site } from "@/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

const find = (slug: string) => {
  const index = posts.findIndex((p) => p.slug === slug);
  return { post: posts[index], next: posts[(index + 1) % posts.length] };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { post } = find((await params).slug);
  return seo({ title: post.seoTitle, description: post.seoText, path: `/blog/${post.slug}`, article: { date: post.date } });
}

export default async function PostPage({ params }: Props) {
  const { post, next } = find((await params).slug);
  const { art, panel } = serviceScenes[post.scene];
  const path = `/blog/${post.slug}`;
  const article = {
    "@type": "BlogPosting", headline: post.title, description: post.seoText, datePublished: post.date, image: `${site}/og.png`,
    mainEntityOfPage: site + path, author: organization, publisher: organization,
  };
  return (
    <>
      <JsonLd items={[article, breadcrumbs([["Home", "/"], ["Blog", "/blog"], [post.title, path]])]} />
      <Animations />
      <Header pills />
      <main>
        <article>
          <header className="px-5 pt-32 lg:grid lg:grid-cols-[1fr_31rem] lg:items-center lg:gap-[4rem] lg:px-[5.4vw] lg:pt-[8rem]">
            <div>
              <Link href="/blog" className="text-base font-medium underline-offset-4 hover:underline lg:text-[1.15rem]">All guides</Link>
              <h1 className="mt-4 text-[2.7rem] leading-none font-[450] tracking-[-0.03em] text-balance lg:mt-[1.4rem] lg:text-[5rem]">{post.title}</h1>
              <p className="mt-6 text-base font-medium text-ink/65 lg:mt-[1.8rem] lg:text-[1.15rem]">{post.topic}, {readingTime(post)}, <time dateTime={post.date}>{new Date(post.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</time></p>
            </div>
            <div className={`mt-10 grid aspect-[5/4] place-items-center rounded-[2rem] p-8 lg:mt-0 lg:rounded-[3rem] lg:p-[3rem] ${panel}`}>
              <svg aria-hidden viewBox="0 0 420 340" className="w-full overflow-visible">{art}</svg>
            </div>
          </header>
          <div className="px-5 py-14 lg:flex lg:gap-[8rem] lg:px-[5.4vw] lg:py-[6rem]">
            <ArticleNav items={post.sections.map((s) => ({ id: anchor(s.heading), label: s.heading }))} />
            <div data-article className="lg:w-[44rem]">
              <p className="text-2xl leading-tight font-medium tracking-tight lg:text-[2.1rem]">{post.summary}</p>
              {post.sections.map((s) => (
                <section key={s.heading} id={anchor(s.heading)} className="scroll-mt-28 pt-12 lg:scroll-mt-[8rem] lg:pt-[3.6rem]">
                  <h2 className="text-2xl leading-tight font-medium tracking-tight lg:text-[2.1rem]">{s.heading}</h2>
                  {s.text.map((t) => <p key={t} className="mt-4 text-[1.1rem] leading-[1.6] lg:text-[1.3rem]">{t}</p>)}
                  {s.list && (
                    <ul className="mt-6 grid gap-3 rounded-[1.6rem] bg-white p-6 text-[1.1rem] leading-snug font-medium lg:rounded-[2rem] lg:p-[2rem] lg:text-[1.25rem]">
                      {s.list.map((l) => (
                        <li key={l} className="flex gap-3.5">
                          <svg aria-hidden viewBox="0 0 24 24" className="mt-[0.05em] size-6 shrink-0"><circle cx="12" cy="12" r="12" fill="#94e88c" /><path d="M7 12.500l3.500 3.500L17 9" fill="none" stroke="#0b0b0b" strokeWidth="1.6" /></svg>
                          {l}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
              <p className="mt-14 text-[1.1rem] leading-[1.6] font-medium lg:mt-[4rem] lg:text-[1.3rem]">{post.more.text} <Link href={post.more.href} className="underline underline-offset-4">{post.more.link}</Link>.</p>
            </div>
          </div>
        </article>
        <Link href={`/blog/${next.slug}`} className="group block bg-white px-5 py-16 lg:px-[5.4vw] lg:py-[5rem]">
          <span className="text-base font-medium text-ink/65 lg:text-[1.15rem]">Next guide</span>
          <span className="mt-3 block max-w-[62rem] text-4xl leading-none font-[450] tracking-[-0.03em] transition-transform duration-500 ease-out group-hover:translate-x-4 lg:text-[4.4rem]">{next.title}</span>
        </Link>
        <Closing {...blog.closing} />
      </main>
    </>
  );
}
