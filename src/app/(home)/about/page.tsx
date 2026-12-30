import type { Metadata } from "next";
import Image from "next/image";
import { SiteStrip, Statement } from "@/components/landing/AboutMotion";
import Animations from "@/components/landing/Animations";
import { Burst } from "@/components/landing/art";
import JsonLd from "@/components/landing/JsonLd";
import Notes from "@/components/landing/Notes";
import { Closing, Header } from "@/components/landing/shared";
import { Heading, PillButton } from "@/components/landing/ui";
import { about } from "@/pages-content";
import { breadcrumbs, company, seo, webPage } from "@/seo";

export const metadata: Metadata = seo({
  title: "About Us: Meet the Partners | Code Clover",
  description: "Meet Palak, Panth and Vrajesh, the partners behind Code Clover, a small web studio that builds websites and Shopify stores for growing businesses.",
  path: "/about",
});

const panels = ["bg-mint", "bg-white lg:mt-[5rem]", "bg-coral lg:mt-[2.5rem]"];
const initials = (name: string) => name.split(" ").map((w) => w[0]).join("");

const people = about.partners.map((p) => ({
  "@type": "Person", name: p.name, jobTitle: p.role, worksFor: company, email: p.email, sameAs: p.links.filter((l) => l.href.startsWith("https")).map((l) => l.href),
}));

export default function AboutPage() {
  return (
    <>
      <JsonLd items={[breadcrumbs([["Home", "/"], ["About", "/about"]]), webPage("AboutPage", "About Code Clover", "/about"), ...people]} />
      <Animations />
      <Header pills />
      <main>
        <section className="px-5 pt-32 pb-20 lg:flex lg:min-h-svh lg:items-center lg:justify-between lg:px-[5.4vw] lg:pt-[6rem] lg:pb-[3rem]">
          <div>
            <h1 className="display">{about.title.map((l) => <span key={l} className="block">{l} </span>)}</h1>
            <p className="mt-6 max-w-[27rem] text-base leading-normal font-medium lg:mt-[2.2rem] lg:text-[1.25rem]">{about.text}</p>
          </div>
          <div className="mx-auto mt-12 grid aspect-square w-full max-w-sm place-items-center rounded-full bg-leaf lg:mx-0 lg:mt-0 lg:w-[29rem] lg:max-w-none">
            <svg aria-hidden viewBox="0 0 300 236" className="w-[74%] overflow-visible"><Burst /></svg>
          </div>
        </section>

        <section className="bg-white px-5 py-24 lg:px-[5.4vw] lg:py-[11rem]"><Statement text={about.statement} /></section>

        <section className="px-5 py-20 lg:px-[5.4vw] lg:pt-[8rem] lg:pb-[9rem]">
          <div className="lg:flex lg:items-end lg:justify-between">
            <Heading lines={about.partnersTitle} />
            <p className="mt-6 max-w-[25rem] text-base leading-normal font-medium lg:mb-3 lg:text-[1.25rem]">{about.partnersText}</p>
          </div>
          <ul className="mt-10 grid gap-12 sm:grid-cols-2 sm:gap-6 lg:mt-[3.6rem] lg:grid-cols-3">
            {about.partners.map((p, i) => (
              <li key={p.name} className={`group ${panels[i % 3].replace(/bg-\S+/, "")}`}>
                <div className={`grid aspect-[4/5] place-items-center overflow-hidden rounded-[2rem] lg:rounded-[3rem] ${panels[i % 3].split(" ")[0]}`}>
                  {p.photo
                    ? <Image src={p.photo} alt={p.name} sizes="(min-width: 64rem) 30vw, (min-width: 40rem) 50vw, 100vw" className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
                    : <span aria-hidden className="display text-[7rem] lg:text-[11rem]">{initials(p.name)}</span>}
                </div>
                <div className="mt-5 flex flex-wrap items-start justify-between gap-4 px-2 lg:mt-[1.5rem]">
                  <div>
                    <h3 className="text-2xl leading-tight font-medium tracking-tight lg:text-[2.1rem]">{p.name}</h3>
                    <p className="mt-1 text-base font-medium text-ink/65 lg:text-[1.15rem]">{p.role}</p>
                  </div>
                  <div className="flex gap-2">
                    {p.links.map((l) => (
                      <a key={l.label} href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" aria-label={`${l.label}, ${p.name}`} className="rounded-full bg-white px-4 py-3 text-sm font-medium transition-colors duration-300 hover:bg-leaf lg:text-base">{l.label}</a>
                    ))}
                  </div>
                  <a href={`mailto:${p.email}`} aria-label={`Email ${p.name}, ${p.email}`} className="flex w-full items-center justify-between gap-3 rounded-full bg-white px-5 py-3.5 text-base font-medium transition-colors duration-300 hover:bg-leaf lg:px-[1.5rem] lg:py-[1rem] lg:text-[1.15rem]">
                    {p.email}
                    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-5 shrink-0"><path d="M7 17 17 7M8 7h9v9" /></svg>
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <Notes {...about.notes} className="bg-white" />

        <section className="overflow-x-clip bg-mint pt-20 pb-10 lg:pt-[8rem] lg:pb-[5rem]">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-8 px-5 lg:mb-[4rem] lg:px-[5.4vw]">
            <Heading lines={about.sitesTitle} />
            <PillButton {...about.sitesButton} />
          </div>
          <SiteStrip />
        </section>
        <Closing {...about.closing} />
      </main>
    </>
  );
}
