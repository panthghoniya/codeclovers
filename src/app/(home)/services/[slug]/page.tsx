import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/blog-content";
import Animations from "@/components/landing/Animations";
import { RichText, Table } from "@/components/landing/ArticleParts";
import Faq from "@/components/landing/Faq";
import JsonLd from "@/components/landing/JsonLd";
import Notes from "@/components/landing/Notes";
import { serviceScenes } from "@/components/landing/ServiceScenes";
import { Closing, Header } from "@/components/landing/shared";
import { Heading, PillButton } from "@/components/landing/ui";
import { content } from "@/content";
import { servicePages } from "@/service-pages";
import { breadcrumbs, company, faqPage, seo, site } from "@/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => servicePages.map(({ slug }) => ({ slug }));

const find = (slug: string) => servicePages.find((s) => s.slug === slug)!;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = find((await params).slug);
  return seo({ title: s.seoTitle, description: s.seoText, path: `/services/${s.slug}` });
}

export default async function ServiceDetail({ params }: Props) {
  const s = find((await params).slug);
  const path = `/services/${s.slug}`;
  const { art, panel } = serviceScenes[s.scene];
  const guides = s.guides.map((slug) => posts.find((p) => p.slug === slug)!);
  const service = {
    "@type": "Service", "@id": `${site}${path}#service`, name: s.name, description: s.seoText, serviceType: s.name, url: site + path, provider: company,
    areaServed: { "@type": "Country", name: "India" },
  };
  return (
    <>
      <JsonLd items={[service, faqPage(s.faqs), breadcrumbs([["Home", "/"], ["Services", "/services"], [s.name, path]])]} />
      <Animations />
      <Header pills />
      <main>
        <section className="px-5 pt-32 pb-16 lg:px-[5.4vw] lg:pt-[8.5rem] lg:pb-[7rem]">
          <div className="lg:grid lg:grid-cols-[1fr_36rem] lg:items-center lg:gap-[4rem]">
            <div>
              <Link href="/services" className="text-base font-medium underline-offset-4 hover:underline lg:text-[1.15rem]">All services</Link>
              <h1 className="mt-4 text-[2.5rem] leading-none font-[450] tracking-[-0.03em] text-balance lg:mt-[1.4rem] lg:text-[4.4rem]">{s.title}</h1>
              <div className="mt-8 lg:mt-[2.4rem]"><PillButton {...content.cta} /></div>
            </div>
            <div className={`mt-10 grid aspect-[5/4] place-items-center rounded-[2rem] p-6 lg:mt-0 lg:rounded-[3rem] lg:p-[2.6rem] ${panel}`}>
              <svg aria-hidden viewBox="0 0 420 340" className="w-full overflow-visible">{art}</svg>
            </div>
          </div>
          <p className="mt-12 max-w-[62rem] text-xl leading-snug font-medium tracking-tight lg:mt-[4.5rem] lg:text-[2rem]"><RichText text={s.answer} /></p>
        </section>

        <section className="bg-white px-5 py-20 lg:px-[5.4vw] lg:py-[8rem]">
          <Heading lines={s.includesTitle} className="max-lg:text-[10.4vw]" />
          <ul className="mt-10 grid gap-x-[3rem] gap-y-9 sm:grid-cols-2 lg:mt-[4rem] lg:grid-cols-3 lg:gap-y-[3rem]">
            {s.includes.map((i) => (
              <li key={i.name} data-fade className="border-t border-black/15 pt-5 lg:pt-[1.5rem]">
                <h3 className="text-2xl leading-tight font-medium tracking-tight lg:text-[1.8rem]">{i.name}</h3>
                <p className="mt-2 text-base leading-[1.55] font-medium lg:mt-[0.7rem] lg:text-[1.15rem]">{i.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-mint px-5 py-20 lg:grid lg:grid-cols-[1fr_44rem] lg:gap-[4rem] lg:px-[5.4vw] lg:py-[8rem]">
          <div>
            <Heading lines={s.tableTitle} className="max-lg:text-[10.4vw] lg:text-[4rem]" />
            <p className="mt-6 max-w-[27rem] text-base leading-[1.55] font-medium lg:text-[1.2rem]">{s.tableText}</p>
          </div>
          <div className="mt-8 min-w-0 lg:mt-0"><Table {...s.table} label={s.tableTitle.join(" ")} /></div>
        </section>

        <Notes {...s.points} />

        <section className="bg-white px-5 py-20 lg:grid lg:grid-cols-[1fr_44rem] lg:gap-[4rem] lg:px-[5.4vw] lg:py-[8rem]">
          <Heading lines={["Read before", "you buy"]} className="max-lg:text-[10.4vw] lg:text-[4rem]" />
          <ul className="mt-10 lg:mt-0">
            {guides.map((g) => (
              <li key={g.slug} className="border-t border-black/15">
                <Link href={`/blog/${g.slug}`} className="group block py-6 lg:py-[1.9rem]">
                  <h3 className="text-xl leading-snug font-medium tracking-tight underline-offset-4 group-hover:underline lg:text-[1.8rem]">{g.title}</h3>
                  <p className="mt-2 text-base leading-normal font-medium text-ink/70 lg:text-[1.15rem]">{g.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
          <nav aria-label="Other services" className="mt-10 lg:col-start-2 lg:mt-[1rem]">
            <h3 className="text-base font-medium text-ink/65 lg:text-[1.15rem]">Other services</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {servicePages.filter((o) => o !== s).map((o) => <li key={o.slug}><Link href={`/services/${o.slug}`} className="block rounded-full bg-mint px-5 py-2.5 text-base font-medium transition-colors hover:bg-leaf">{o.name}</Link></li>)}
            </ul>
          </nav>
        </section>

        <div className="relative">
          <Faq items={s.faqs} />
          <Closing {...s.closing} />
        </div>
      </main>
    </>
  );
}
