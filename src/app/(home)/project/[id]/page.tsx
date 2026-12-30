import type { Metadata } from "next";
import Link from "next/link";
import Animations from "@/components/landing/Animations";
import BrowserWindow from "@/components/landing/BrowserWindow";
import JsonLd from "@/components/landing/JsonLd";
import Notes from "@/components/landing/Notes";
import { Closing, Header } from "@/components/landing/shared";
import { PillButton } from "@/components/landing/ui";
import { cases } from "@/pages-content";
import { breadcrumbs, company, seo, site as pageSite } from "@/seo";
import { projects, work } from "@/work-content";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return cases.map(({ id }) => ({ id }));
}

const find = (id: string) => {
  const index = cases.findIndex((c) => c.id === id);
  const item = cases[index];
  return { ...item, site: projects.find((p) => p.name === item.name)!, next: cases[(index + 1) % cases.length] };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id, name, text } = find((await params).id);
  return seo({ title: `${name} Website Project | Code Clover`, description: text, path: `/project/${id}` });
}

export default async function ProjectPage({ params }: Props) {
  const { id, name, text, tech, notes, site, next } = find((await params).id);
  return (
    <>
      <JsonLd items={[breadcrumbs([["Home", "/"], ["Work", "/work"], [name, `/project/${id}`]]), { "@type": "CreativeWork", name: `${name} website`, description: text, url: `${pageSite}/project/${id}`, creator: company, sameAs: site.url, keywords: tech }]} />
      <Animations />
      <Header pills />
      <main>
        <section className="px-5 pt-32 pb-20 lg:px-[5.4vw] lg:pt-[9.5rem] lg:pb-[8rem]">
          <Link href="/work" className="text-base font-medium underline-offset-4 hover:underline lg:text-[1.15rem]">All work</Link>
          <h1 className="display mt-4 max-lg:text-[12vw]">{name}</h1>
          <div className="mt-10 grid place-items-center rounded-[2rem] bg-coral px-5 py-12 lg:mt-[3rem] lg:rounded-[3rem] lg:py-[4.5rem]">
            <div className="w-full lg:w-[62rem]"><BrowserWindow image={site.image} url={site.url} alt={`${name} website`} sizes="(min-width: 64rem) 70vw, 90vw" first /></div>
          </div>
          <div className="mt-10 lg:mt-[4rem] lg:flex lg:justify-between lg:gap-[5rem]">
            <p className="text-2xl leading-tight font-medium tracking-tight lg:max-w-[46rem] lg:text-[2.4rem]">{text}</p>
            <div className="mt-8 lg:mt-[0.5rem] lg:w-[24rem]">
              <h2 className="text-base font-medium text-ink/65 lg:text-[1.15rem]">Built with</h2>
              <ul className="mt-3 flex flex-wrap gap-2">{tech.map((t) => <li key={t} className="rounded-full bg-mint px-5 py-2.5 text-base font-medium">{t}</li>)}</ul>
              <div className="mt-8"><PillButton label="Visit Website" href={site.url} /></div>
            </div>
          </div>
        </section>
        <Notes {...notes} className="bg-mint" />
        <Link href={`/project/${next.id}`} className="group block bg-white px-5 py-16 lg:px-[5.4vw] lg:py-[5rem]">
          <span className="text-base font-medium text-ink/65 lg:text-[1.15rem]">Next project</span>
          <span className="display mt-2 block transition-transform duration-500 ease-out group-hover:translate-x-4 max-lg:text-[10.4vw]">{next.name}</span>
        </Link>
        <Closing {...work.closing} />
      </main>
    </>
  );
}
