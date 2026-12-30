import type { Metadata } from "next";
import { Sketch, Spark, TapPhone } from "@/components/landing/art";
import Animations from "@/components/landing/Animations";
import ContactForm from "@/components/landing/ContactForm";
import JsonLd from "@/components/landing/JsonLd";
import Inboxes from "@/components/landing/Inboxes";
import Notes from "@/components/landing/Notes";
import { Footer, Header } from "@/components/landing/shared";
import { contact } from "@/pages-content";
import { breadcrumbs, organization, seo, webPage } from "@/seo";

export const metadata: Metadata = seo({
  title: "Contact Us: Start Your Website | Code Clover",
  description: "Tell Code Clover what you sell and what your site should do. Message us on WhatsApp at +91 84603 42303 or send an email to start your project.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd items={[breadcrumbs([["Home", "/"], ["Contact", "/contact"]]), webPage("ContactPage", "Contact Code Clover", "/contact"), organization]} />
      <Animations />
      <Header pills />
      <main className="flex min-h-svh flex-col bg-leaf px-5 pt-32 lg:px-[2.4vw] lg:pt-[8.5rem]">
        <div className="mb-16 grid gap-12 lg:mb-[4rem] lg:grid-cols-[1fr_44rem] lg:gap-[4rem] lg:pl-[3vw]">
          <div className="lg:flex lg:flex-col">
            <h1 className="display">{contact.title.map((l) => <span key={l} className="block">{l} </span>)}</h1>
            <p className="mt-6 max-w-[25rem] text-base leading-normal font-medium lg:mt-[2rem] lg:text-[1.25rem]">{contact.text}</p>
            <ul className="mt-8 grid justify-items-start gap-3 text-lg font-medium lg:mt-[2.4rem] lg:text-[1.45rem]">
              <li><a href={`tel:+${contact.whatsapp}`} className="underline-offset-4 hover:underline">{contact.phone}</a></li>
              <li><a href={`mailto:${contact.email}`} className="break-all underline-offset-4 hover:underline">{contact.email}</a></li>
            </ul>
            <svg aria-hidden viewBox="-8 0 210 206" className="mt-auto hidden w-[17rem] overflow-visible lg:block"><TapPhone /><Sketch><Spark x={214} y={24} r={12} /></Sketch></svg>
          </div>
          <ContactForm />
        </div>
        <Inboxes />
        <Notes {...contact.notes} className="mb-16 rounded-[2rem] bg-white lg:mb-[4rem] lg:rounded-[3rem] lg:px-[3vw]" />
        <Footer />
      </main>
    </>
  );
}
