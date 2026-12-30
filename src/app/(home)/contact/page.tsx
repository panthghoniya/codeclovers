import type { Metadata } from "next";
import { Sketch, Spark, TapPhone } from "@/components/landing/art";
import Animations from "@/components/landing/Animations";
import ContactForm from "@/components/landing/ContactForm";
import JsonLd from "@/components/landing/JsonLd";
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
          <div className="relative">
            <h1 className="display">{contact.title.map((l) => <span key={l} className="block">{l} </span>)}</h1>
            <p className="mt-6 max-w-[25rem] text-base leading-normal font-medium lg:mt-[2rem] lg:text-[1.25rem]">{contact.text}</p>
            <ul className="mt-8 grid justify-items-start gap-3 text-lg font-medium lg:mt-[2.4rem] lg:text-[1.45rem]">
              <li><a href={`tel:+${contact.whatsapp}`} className="underline-offset-4 hover:underline">{contact.phone}</a></li>
            </ul>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:mt-[2.4rem] lg:max-w-[30rem] lg:grid-cols-1 lg:gap-[1rem]">
              {contact.inboxes.map((i) => (
                <li key={i.email}>
                  <a href={`mailto:${i.email}`} className="group flex h-full items-end justify-between gap-4 rounded-[1.6rem] bg-ink p-5 text-white transition-colors duration-300 hover:bg-white hover:text-ink lg:rounded-[2rem] lg:p-[1.6rem]">
                    <span>
                      <span className="block text-base font-medium lg:text-[1.15rem]">{i.name}</span>
                      <span className="block text-sm font-medium text-white/65 transition-colors duration-300 group-hover:text-ink/65 lg:text-base">{i.text}</span>
                      <span className="mt-4 block text-lg leading-tight font-medium tracking-tight break-all text-leaf transition-colors duration-300 group-hover:text-ink lg:mt-[1.2rem] lg:text-[1.6rem]">{i.email}</span>
                    </span>
                    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-6 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"><path d="M7 17 17 7M8 7h9v9" /></svg>
                  </a>
                </li>
              ))}
            </ul>
            <svg aria-hidden viewBox="-8 0 210 206" className="absolute top-[1rem] -right-[0.5rem] hidden w-[11rem] overflow-visible lg:block"><TapPhone /><Sketch><Spark x={214} y={24} r={12} /></Sketch></svg>
          </div>
          <ContactForm />
        </div>
        <Notes {...contact.notes} className="mb-16 rounded-[2rem] bg-white lg:mb-[4rem] lg:rounded-[3rem] lg:px-[3vw]" />
        <Footer />
      </main>
    </>
  );
}
