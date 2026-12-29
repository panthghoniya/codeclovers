import Link from "next/link";
import Animations from "@/components/landing/Animations";
import Faq from "@/components/landing/Faq";
import Hero from "@/components/landing/Hero";
import { Burst, CalendarIcon, PlaceTask, Sketch, Spark, TapPhone, TaskList } from "@/components/landing/art";
import { CalendarScreen, LaunchScreen, Phone } from "@/components/landing/phone";
import { serviceArt } from "@/components/landing/ServiceArt";
import { Heading, PillButton } from "@/components/landing/ui";
import { content } from "@/content";

const { logo, nav, cta, intro, servicesTitle, services, banner, featuresTitle, features, reviewsTitle, reviews, closing, footer } = content;

const featureLayout = [
  { icon: <TaskList />, box: "0 0 130 100", pos: "lg:top-[42.5rem] lg:left-[12.8%]" },
  { icon: <CalendarIcon />, box: "0 0 142 102", pos: "lg:top-[59.5rem] lg:left-[73.5%]" },
  { icon: <TapPhone />, box: "-8 0 200 206", pos: "lg:top-[74rem] lg:left-[15.5%]" },
];

export default function Home() {
  return (
    <>
      <Animations />

      <header className="fixed inset-x-0 top-0 z-50 flex items-start justify-between px-5 pt-4 before:absolute before:inset-x-0 before:top-0 before:-z-10 before:h-24 before:mask-[linear-gradient(black_60%,transparent)] before:backdrop-blur-lg lg:px-[2.4vw] lg:before:hidden lg:pt-[1.1rem]">
        <a href="#top" aria-label="Code Clover, back to top" className="pt-1 text-xl leading-[0.85] font-medium tracking-tight lg:text-[1.5rem]">
          {logo[0]}<span className="block pl-[1.15em]">{logo[1]}</span>
        </a>
        <nav className="flex items-center gap-5 lg:gap-9">
          <ul className="hidden gap-7 text-base font-medium md:flex lg:gap-9">
            {nav.links.map((l) => <li key={l.href}><Link href={l.href} className="underline-offset-4 hover:underline">{l.label}</Link></li>)}
          </ul>
          <details className="group relative text-base font-medium md:hidden">
            <summary className="cursor-pointer list-none py-3 [&::-webkit-details-marker]:hidden">Menu</summary>
            <ul className="absolute top-full right-0 mt-2 w-44 rounded-3xl bg-white p-3 shadow-xl">
              {nav.links.map((l) => <li key={l.href}><Link href={l.href} className="block rounded-2xl px-4 py-3 active:bg-paper">{l.label}</Link></li>)}
            </ul>
          </details>
          <PillButton {...nav.button} small />
        </nav>
      </header>

      <main id="top">
        <Hero />

        {/* Intro: pinned while the curves draw */}
        <section data-intro className="relative lg:h-[175vh]">
          <div className="relative overflow-hidden px-5 py-20 lg:sticky lg:top-0 lg:h-screen lg:p-0">
            <svg aria-hidden viewBox="0 0 910 510" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full fill-none stroke-ink/80 stroke-[0.8]">
              <path data-curve pathLength={1} strokeDasharray={1} d="M-10 140C50 235 120 262 195 250C300 232 350 122 480 119C590 118 700 205 920 226" />
              <path data-curve pathLength={1} strokeDasharray={1} d="M-10 190C60 275 130 292 200 290C360 280 460 88 620 87C730 88 780 150 920 160" />
            </svg>
            <svg data-intro-item aria-hidden viewBox="0 0 470 660" className="relative mx-auto w-[78%] max-w-sm overflow-visible lg:absolute lg:top-[7.9rem] lg:left-[15%] lg:w-[29.4rem] lg:max-w-none">
              <Phone x={12} y={45}><CalendarScreen /></Phone>
            </svg>
            <div data-intro-item className="relative mt-12 lg:absolute lg:top-[26.5rem] lg:left-[61.5%] lg:mt-0 lg:w-[21rem]">
              <h2 className="text-3xl leading-[1.05] font-medium tracking-tight lg:text-[2.6rem] lg:leading-[1]">{intro.title} <em className="font-light">{intro.titleItalic}</em></h2>
              <p className="mt-3 max-w-[19.5rem] text-base leading-normal font-medium lg:text-[1.15rem]">{intro.text}</p>
            </div>
          </div>
        </section>

        {/* Stacked cards, then the green banner slides over them */}
        <section id="services" className="relative pt-12 lg:pt-[10rem]">
          <Heading lines={servicesTitle} className="px-5 pb-14 lg:px-[5.4vw] lg:pb-[4.5rem]" />
          {services.map((text, i) => (
            <article key={text} data-layer className="sticky top-20 h-[min(calc(100svh-5rem),32rem)] lg:top-[7.4rem] lg:h-[calc(100vh-7.4rem)]">
              <div data-layer-inner className="h-full rounded-[2rem] bg-white lg:rounded-t-[3.5rem] lg:rounded-b-none">
                <div data-layer-content className="flex h-full flex-col gap-5 px-5 pt-7 pb-6 lg:flex-row lg:justify-between lg:px-[5.2vw] lg:pt-[5.2rem] lg:pb-[4.5rem]">
                  <div className="lg:flex lg:w-[27rem] lg:flex-col">
                    <span className="inline-block w-fit rounded-full bg-mint px-4 py-1 text-base font-medium lg:px-[1.15rem] lg:text-[1.2rem]">0{i + 1}</span>
                    <h3 className="mt-4 text-[1.7rem] leading-[1.080] font-medium tracking-tight lg:mt-[9.5rem] lg:text-[2.55rem]">{text}</h3>
                  </div>
                  <div className={`min-h-0 flex-1 overflow-hidden rounded-[2rem] lg:max-w-[40rem] lg:rounded-[4.4rem] ${serviceArt[i].bg}`}>{serviceArt[i].art}</div>
                </div>
              </div>
            </article>
          ))}
          <div data-layer className="relative flex min-h-svh flex-col items-center justify-center bg-leaf px-5 text-center">
            <svg aria-hidden data-fade viewBox="-4 -4 190 160" className="absolute top-[12%] left-[7%] w-28 overflow-visible lg:top-[17%] lg:w-[11.5rem]"><PlaceTask /></svg>
            <div className="relative">
              <Heading lines={banner} />
              <svg aria-hidden viewBox="0 0 20 20" className="absolute -top-4 -left-5 size-5"><Sketch><Spark x={10} y={10} r={9} /></Sketch></svg>
              <svg aria-hidden viewBox="0 0 20 20" className="absolute top-1/2 -right-8 size-5"><Sketch><Spark x={10} y={10} r={9} /></Sketch></svg>
            </div>
            <div className="mt-10 lg:mt-[4.5rem]"><PillButton {...cta} /></div>
            <svg aria-hidden data-fade viewBox="-8 0 200 206" className="absolute right-[7%] bottom-[10%] w-28 overflow-visible lg:bottom-[13%] lg:w-[12rem]"><TapPhone /></svg>
          </div>
        </section>

        {/* Features: phone stays put while the text scrolls past */}
        <section data-features className="relative px-5 pt-24 pb-16 lg:h-[104rem] lg:p-0">
          <div className="lg:absolute lg:inset-x-0 lg:top-0 lg:h-[calc(100vh+26rem)]">
            <div data-features-title className="lg:sticky lg:top-0 lg:px-[5.4vw] lg:pt-[11.6rem]"><Heading lines={featuresTitle} className="max-lg:text-[9.3vw]" /></div>
          </div>
          <div className="lg:absolute lg:inset-0 lg:pt-[28.5rem]">
            <svg aria-hidden viewBox="0 0 470 660" className="relative mx-auto mt-10 block w-[78%] max-w-sm overflow-visible lg:sticky lg:top-[5rem] lg:left-0 lg:mt-0 lg:ml-[36%] lg:w-[29.4rem] lg:max-w-none">
              <Phone x={12} y={45}><LaunchScreen /></Phone>
            </svg>
          </div>
          <ul className="mt-14 grid gap-12 sm:grid-cols-2 lg:mt-0 lg:block">
            {features.map((f, i) => (
              <li key={f.title} className={`lg:absolute lg:w-[18.5rem] ${featureLayout[i].pos}`}>
                <div data-fade>
                  <svg aria-hidden viewBox={featureLayout[i].box} className="h-24 overflow-visible lg:h-[7rem]">{featureLayout[i].icon}</svg>
                  <h3 className="mt-6 max-w-[15rem] text-2xl leading-none font-medium tracking-tight lg:text-[1.8rem]">{f.title}</h3>
                  <p className="mt-3 text-base leading-normal font-medium lg:text-[1.15rem]">{f.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Reviews: pinned, cards slide sideways with the scroll */}
        <section data-reviews className="relative py-16 lg:mt-[8rem] lg:h-[190vh] lg:py-0">
          <div className="lg:sticky lg:top-0 lg:h-screen lg:overflow-hidden lg:pt-[6rem]">
            <Heading
              lines={reviewsTitle}
              className="px-5 lg:px-[5.4vw]"
              after={<svg aria-hidden viewBox="0 0 72 72" className="ml-[0.060em] inline-block size-[0.740em] align-[-0.020em]"><circle cx="36" cy="36" r="36" fill="#94e88c" /><path d="M20 42Q36 60 52 42" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" /></svg>}
            />
            <ul data-track tabIndex={0} aria-label="Client reviews" className="no-scrollbar mt-10 flex snap-x scroll-px-5 gap-4 overflow-x-auto px-5 lg:mt-[4.8rem] lg:w-max lg:snap-none lg:gap-[1.4rem] lg:overflow-visible lg:px-[5.4vw]">
              {reviews.map((r, i) => (
                <li key={i} className={`flex min-h-80 w-[80vw] shrink-0 snap-start flex-col justify-between rounded-[2.2rem] bg-white p-7 lg:min-h-[24.3rem] lg:rounded-[3.3rem] lg:p-[2.8rem] ${i === 1 ? "sm:w-[34rem] lg:w-[36.4rem]" : "sm:w-[24rem] lg:w-[27rem]"}`}>
                  <span aria-hidden className="grid size-16 place-items-center rounded-full bg-paper text-xl font-medium lg:size-[5rem]">{r.name[0]}</span>
                  <div className="mt-10">
                    <blockquote className="text-lg leading-[1.250] font-medium lg:text-[1.4rem]">“{r.text}”</blockquote>
                    <p className="mt-5 flex items-center justify-end gap-2.5 text-base font-medium lg:text-[1.2rem]"><span className="size-2.5 rounded-full bg-leaf" />{r.name}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ stays pinned while the closing panel slides over it */}
        <div className="relative">
          <Faq />
          <section className="relative flex min-h-svh flex-col items-center bg-leaf px-5 pt-24 text-center lg:pt-[7rem]">
            <svg aria-hidden viewBox="0 0 300 236" className="w-60 overflow-visible lg:w-[17rem]"><Burst /></svg>
            <Heading lines={closing.title} className="mt-8 max-lg:text-[9.3vw] lg:mt-[2.4rem]" />
            <p className="mt-6 text-lg font-medium lg:mt-[2.4rem] lg:text-[1.45rem]">{closing.text}</p>
            <div className="mt-8 mb-16 lg:mt-[3.2rem]"><PillButton {...cta} /></div>
            <footer className="mt-auto flex w-full flex-wrap justify-between gap-x-10 gap-y-3 pb-7 text-sm font-medium lg:px-[1.5vw] lg:text-base">
              <p>{footer.copyright}</p>
              <div className="flex gap-8 lg:gap-[5rem]">{footer.links.map((l) => <a key={l.label} href={l.href} className="underline-offset-4 hover:underline">{l.label}</a>)}</div>
            </footer>
          </section>
        </div>
      </main>
    </>
  );
}
