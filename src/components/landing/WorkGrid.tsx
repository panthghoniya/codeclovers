"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { filters, projects, type Filter } from "@/work-content";
import { cases } from "@/pages-content";
import BrowserWindow from "./BrowserWindow";

gsap.registerPlugin(useGSAP, Flip, ScrollTrigger);

/** Wide and narrow cards alternate: wide-narrow, then narrow-wide. A lone last card fills its row. */
function span(position: number, total: number) {
  if (position === total - 1 && total % 2) return "lg:col-span-12";
  return [0, 3].includes(position % 4) ? "lg:col-span-7" : "lg:col-span-5";
}

export default function WorkGrid() {
  const root = useRef<HTMLElement>(null);
  const before = useRef<Flip.FlipState | null>(null);
  const [filter, setFilter] = useState<Filter>("All");
  const shown = projects.filter((p) => filter === "All" || p.type === filter);

  const choose = (next: Filter) => {
    if (next === filter) return;
    before.current = Flip.getState(gsap.utils.toArray("[data-card]", root.current));
    setFilter(next);
  };

  // Cards glide from their old place to the new one.
  useGSAP(
    () => {
      if (!before.current) return;
      ScrollTrigger.refresh(); // the page is now taller or shorter
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      Flip.from(before.current, {
        targets: "[data-card]", duration: 0.7, ease: "power3.inOut", absoluteOnLeave: true,
        onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.6, delay: 0.15 }),
        onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.92, duration: 0.3 }),
      });
    },
    { scope: root, dependencies: [filter] },
  );

  // Each window drifts a little inside its panel.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((el) => {
          gsap.fromTo(el, { yPercent: 9 }, { yPercent: -9, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: 0.6 } });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-label="Projects" className="relative z-20 rounded-t-[2rem] bg-paper px-5 pt-10 pb-24 lg:px-[5.4vw] lg:pt-[4rem] lg:pb-[9rem]">
      <div role="group" aria-label="Filter projects by industry" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:gap-3 lg:px-0">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => choose(f)}
            className={`h-12 shrink-0 cursor-pointer rounded-full px-6 text-base font-medium transition-colors duration-300 lg:h-[3.4rem] lg:px-7 lg:text-[1.15rem] ${filter === f ? "bg-ink text-white" : "bg-white hover:bg-mint"}`}
          >
            {f}
            <span className={`ml-2 text-sm ${filter === f ? "text-leaf" : "text-ink/60"}`}>{f === "All" ? projects.length : projects.filter((p) => p.type === f).length}</span>
          </button>
        ))}
      </div>

      <ul className="relative mt-8 grid gap-x-6 gap-y-10 lg:mt-[2.6rem] lg:grid-cols-12 lg:gap-y-[3.4rem]">
        {projects.map((p) => {
          const position = shown.indexOf(p);
          const story = cases.find((c) => c.name === p.name);
          return (
            <li key={p.name} data-card className={position < 0 ? "hidden" : span(position, shown.length)}>
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="group block rounded-[2rem] outline-offset-8 lg:rounded-[3rem]">
                <div className={`grid h-64 place-items-center overflow-hidden rounded-[2rem] sm:h-96 lg:h-[30rem] lg:rounded-[3rem] ${p.panel}`}>
                  <div data-drift className="w-[82%] max-w-[40rem]">
                    <div className="-rotate-4 transition-transform duration-600 ease-out group-hover:scale-[1.04] group-hover:rotate-0 group-focus-visible:rotate-0">
                      <BrowserWindow image={p.image} url={p.url} alt={`${p.name} website`} sizes="(min-width: 64rem) 44vw, 82vw" />
                    </div>
                  </div>
                </div>
                <div className="mt-5 flex items-center justify-between gap-6 px-2 lg:mt-[1.5rem] lg:px-4">
                  <div>
                    <h2 className="text-2xl leading-tight font-medium tracking-tight lg:text-[2.1rem]">{p.name}</h2>
                    <p className="mt-1 text-base font-medium text-ink/65 lg:text-[1.15rem]">{p.text}</p>
                  </div>
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white transition-colors duration-300 group-hover:bg-leaf lg:size-[3.8rem]">
                    <svg aria-hidden viewBox="0 0 16 16" className="size-4 fill-none stroke-ink stroke-[1.4] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 lg:size-5"><path d="M4 12L12 4M5 4h7v7" /></svg>
                  </span>
                </div>
              </a>
              {story && <Link href={`/project/${story.id}`} className="mt-2 inline-block px-2 py-2 text-base font-medium underline underline-offset-4 lg:px-4 lg:text-[1.15rem]">About the {p.name} project</Link>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
