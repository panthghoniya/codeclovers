import Image from "next/image";
import { contact } from "@/pages-content";
import { Heading } from "./ui";

/** The company's email addresses, one row each. The whole row opens a new mail. */
export default function Inboxes() {
  return (
    <section className="mb-5 rounded-[2rem] bg-ink px-5 py-14 text-white sm:px-9 lg:mb-[2rem] lg:rounded-[3rem] lg:px-[3vw] lg:py-[6rem]">
      <div className="lg:flex lg:items-end lg:justify-between">
        <Heading lines={contact.inboxesTitle} className="max-lg:text-[10.4vw] lg:text-[5rem]" />
        <p className="mt-5 max-w-[25rem] text-base leading-normal font-medium text-white/75 lg:mb-2 lg:text-[1.25rem]">{contact.inboxesText}</p>
      </div>
      <ul className="mt-8 border-b border-white/20 lg:mt-[3.6rem]">
        {contact.inboxes.map((i) => (
          <li key={i.email} data-fade className="border-t border-white/20">
            <a href={`mailto:${i.email}`} className="group -mx-3 flex items-center gap-4 rounded-3xl px-3 py-5 transition-colors duration-300 hover:bg-leaf hover:text-ink focus-visible:outline-white lg:gap-[1.6rem] lg:py-[1.5rem]">
              <span aria-hidden className="grid size-14 shrink-0 place-items-center overflow-hidden rounded-full bg-mint text-2xl font-medium text-ink lg:size-[4.4rem] lg:text-[2rem]">
                {i.photo ? <Image src={i.photo} alt="" sizes="8rem" className="size-full object-cover object-top" /> : "@"}
              </span>
              <span className="min-w-0 flex-1 lg:flex lg:items-center">
                <span className="block lg:w-[24rem]">
                  <span className="block text-xl leading-tight font-medium tracking-tight lg:text-[1.7rem]">{i.name}</span>
                  <span className="block text-sm font-medium text-white/65 transition-colors duration-300 group-hover:text-ink/70 lg:mt-1 lg:text-[1.05rem]">{i.text}</span>
                </span>
                <span className="mt-1 block text-base font-medium break-all text-leaf transition-colors duration-300 group-hover:text-ink lg:mt-0 lg:text-[1.7rem] lg:tracking-tight">{i.email}</span>
              </span>
              <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-6 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 lg:size-[2rem]"><path d="M7 17 17 7M8 7h9v9" /></svg>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
