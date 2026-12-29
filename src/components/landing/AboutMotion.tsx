"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { projects } from "@/work-content";
import BrowserWindow from "./BrowserWindow";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** A large sentence that darkens word by word as it is read. */
export function Statement({ text }: { text: string }) {
  const root = useRef<HTMLParagraphElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo("[data-word]", { opacity: 0.16 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: root.current, start: "top 78%", end: "bottom 50%", scrub: 0.4 } });
      });
    },
    { scope: root },
  );
  return (
    <p ref={root} className="text-[1.9rem] leading-[1.18] font-medium tracking-tight lg:max-w-[72rem] lg:text-[4.1rem] lg:leading-[1.12]">
      {text.split(" ").map((w, i) => <span key={i} data-word>{w} </span>)}
    </p>
  );
}

/** Client sites that slide sideways with the scroll. */
export function SiteStrip() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 64rem)", () => {
        const row = root.current!.firstElementChild as HTMLElement;
        gsap.to(row, { x: () => window.innerWidth - row.scrollWidth, ease: "none", scrollTrigger: { trigger: root.current, start: "top 85%", end: "bottom 10%", scrub: 0.6, invalidateOnRefresh: true } });
      });
    },
    { scope: root },
  );
  return (
    <div ref={root} className="no-scrollbar overflow-x-auto motion-safe:lg:overflow-x-clip">
      <ul className="flex w-max gap-4 px-5 pt-2 pb-14 lg:gap-[1.6rem] lg:px-[5.4vw]">
        {projects.map((p, i) => (
          <li key={p.name} className={`w-72 lg:w-[27rem] ${i % 2 ? "lg:mt-[3.4rem]" : ""}`}>
            <a href={p.url} target="_blank" rel="noopener noreferrer" className="block rounded-xl transition-transform duration-500 hover:-translate-y-2 lg:rounded-[1.2rem]">
              <BrowserWindow image={p.image} url={p.url} alt={`${p.name} website`} sizes="(min-width: 64rem) 30vw, 18rem" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
