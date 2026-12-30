import type { Metadata } from "next";
import Animations from "@/components/landing/Animations";
import JsonLd from "@/components/landing/JsonLd";
import Notes from "@/components/landing/Notes";
import { Closing, Header } from "@/components/landing/shared";
import WorkFan from "@/components/landing/WorkFan";
import WorkGrid from "@/components/landing/WorkGrid";
import WorkProcess from "@/components/landing/WorkProcess";
import { projects, work } from "@/work-content";
import { breadcrumbs, itemList, seo, webPage } from "@/seo";

export const metadata: Metadata = seo({
  title: "Our Work: Websites and Online Stores | Code Clover",
  description: "See ten websites and online stores built by Code Clover for saree and skincare brands, exporters, manufacturers and service businesses.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <JsonLd items={[breadcrumbs([["Home", "/"], ["Work", "/work"]]), webPage("CollectionPage", "Websites and stores by Code Clover", "/work", { mainEntity: itemList(projects.map(({ name, url }) => ({ name, url }))) })]} />
      <Animations />
      <Header pills />
      <main>
        <section className="overflow-x-clip px-5 pt-32 pb-16 lg:px-[5.4vw] lg:pt-[9.5rem] lg:pb-[5rem]">
          <div className="lg:flex lg:items-end lg:justify-between">
            <h1 className="display max-lg:text-[10.4vw]">{work.title.map((l) => <span key={l} className="block">{l} </span>)}</h1>
            <p className="mt-6 max-w-[25rem] text-base leading-normal font-medium lg:mt-0 lg:mb-3 lg:max-w-[22rem] lg:text-[1.15rem]">{work.text}</p>
          </div>
          <WorkFan />
        </section>
        <WorkGrid />
        <WorkProcess />
        <Notes {...work.notes} />
        <Closing {...work.closing} />
      </main>
    </>
  );
}
