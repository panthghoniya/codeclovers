// Header, footer and closing panel, shared by every page.
import Link from "next/link";
import { content } from "@/content";
import { Burst } from "./art";
import { Heading, LogoMark, PillButton } from "./ui";

const { logo, nav, cta, footer } = content;

/** "pills" puts white behind the logo and links, for pages where dark pictures scroll under them. */
export function Header({ pills }: { pills?: boolean }) {
  return (
    <header className={`fixed inset-x-0 top-0 z-50 flex items-start justify-between px-5 pt-4 lg:px-[2.4vw] lg:pt-[1.1rem] ${pills ? "" : "before:absolute before:inset-x-0 before:top-0 before:-z-10 before:h-24 before:mask-[linear-gradient(black_60%,transparent)] before:backdrop-blur-lg lg:before:hidden"}`}>
      <Link href="/" className={`flex items-center gap-[0.35em] text-[1.05rem] sm:text-xl leading-[0.85] font-medium tracking-tight lg:text-[1.5rem] ${pills ? "-ml-3 rounded-2xl bg-white py-1 pr-3 pl-2 lg:-ml-3 lg:pr-4 lg:pl-3" : ""}`}>
        <LogoMark className="h-[2.1em] w-auto shrink-0" />
        <span>{logo[0]} <span className="block">{logo[1]}</span><span className="sr-only"> home</span></span>
      </Link>
      <nav className={`flex items-center ${pills ? "gap-1.5 md:gap-2" : "gap-5 lg:gap-9"}`}>
        <ul className={`hidden gap-7 text-base font-medium md:flex lg:gap-9 ${pills ? "h-12 items-center rounded-full bg-white px-7 lg:h-[3.4rem]" : ""}`}>
          {nav.links.map((l) => <li key={l.href}><Link href={l.href} className="underline-offset-4 hover:underline">{l.label}</Link></li>)}
        </ul>
        <details className="group relative text-base font-medium md:hidden">
          <summary className={`cursor-pointer list-none py-3 [&::-webkit-details-marker]:hidden ${pills ? "rounded-full bg-white px-4" : ""}`}>Menu</summary>
          <ul className="absolute top-full right-0 mt-2 w-44 rounded-3xl bg-white p-3 shadow-xl">
            {nav.links.map((l) => <li key={l.href}><Link href={l.href} className="block rounded-2xl px-4 py-3 active:bg-paper">{l.label}</Link></li>)}
          </ul>
        </details>
        <PillButton {...nav.button} small />
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-auto flex w-full flex-wrap items-center gap-x-10 gap-y-3 pr-20 pb-7 text-left text-sm font-medium lg:pr-[6.5rem] lg:pl-[1.5vw] lg:text-base">
      <nav aria-label="Footer" className="w-full lg:order-2 lg:mr-auto lg:w-auto">
        <ul className="flex flex-wrap gap-x-6 gap-y-2 lg:gap-x-8">
          {[{ label: "Home", href: "/" }, ...nav.links, { label: "Sitemap", href: "/sitemap" }].map((l) => <li key={l.href}><Link href={l.href} className="inline-block py-1 underline-offset-4 hover:underline">{l.label}</Link></li>)}
        </ul>
      </nav>
      <p className="lg:order-1">{footer.copyright}</p>
      <ul className="flex gap-6 lg:order-3 lg:gap-8">{footer.links.map((l) => <li key={l.label}><a href={l.href} className="inline-block py-1 underline-offset-4 hover:underline">{l.label}</a></li>)}</ul>
    </footer>
  );
}

/** Last green panel, with the footer. */
export function Closing({ title, text }: { title: string[]; text: string }) {
  return (
    <section className="relative flex min-h-svh flex-col items-center bg-leaf px-5 pt-24 text-center lg:pt-[7rem]">
      <svg aria-hidden viewBox="0 0 300 236" className="w-60 overflow-visible lg:w-[17rem]"><Burst /></svg>
      <Heading lines={title} className="mt-8 max-lg:text-[9.3vw] lg:mt-[2.4rem]" />
      <p className="mt-6 text-lg font-medium lg:mt-[2.4rem] lg:text-[1.45rem]">{text}</p>
      <div className="mt-8 mb-16 lg:mt-[3.2rem]"><PillButton {...cta} /></div>
      <Footer />
    </section>
  );
}
