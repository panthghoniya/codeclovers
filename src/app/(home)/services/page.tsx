import type { Metadata } from "next";
import Animations from "@/components/landing/Animations";
import Faq from "@/components/landing/Faq";
import ServiceShowcase from "@/components/landing/ServiceShowcase";
import JsonLd from "@/components/landing/JsonLd";
import { Closing, Header } from "@/components/landing/shared";
import Stairs from "@/components/landing/Stairs";
import { services } from "@/pages-content";
import { breadcrumbs, company, faqPage, seo, site } from "@/seo";

export const metadata: Metadata = seo({
  title: "Website, Shopify, ERP and SEO Services | Code Clover",
  description: "Website development, Shopify stores, custom ERP software, speed and SEO services. See how Code Clover plans, designs, builds and launches your site.",
  path: "/services",
});

const offered = services.list.map((s) => ({
  "@type": "Service", name: s.name, description: s.text, serviceType: s.name, provider: company, url: `${site}/services${s.page ? `/${s.page}` : ""}`, areaServed: { "@type": "Country", name: "India" },
}));

export default function ServicesPage() {
  return (
    <>
      <JsonLd items={[breadcrumbs([["Home", "/"], ["Services", "/services"]]), ...offered, faqPage(services.faqs)]} />
      <Animations />
      <Header pills />
      <main>
        <section className="px-5 pt-32 pb-12 lg:flex lg:items-end lg:justify-between lg:px-[5.4vw] lg:pt-[9.5rem] lg:pb-[2rem]">
          <h1 className="display">{services.title.map((l) => <span key={l} className="block">{l} </span>)}</h1>
          <p className="mt-6 max-w-[25rem] text-base leading-normal font-medium lg:mt-0 lg:mb-3 lg:text-[1.25rem]">{services.text}</p>
        </section>
        <ServiceShowcase />
        <Stairs />
        <div className="relative">
          <Faq items={services.faqs} />
          <Closing {...services.closing} />
        </div>
      </main>
    </>
  );
}
