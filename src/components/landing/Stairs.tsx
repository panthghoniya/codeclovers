"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { services } from "@/pages-content";
import { Heading } from "./ui";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Each step stands higher than the one before.
const look = ["bg-paper lg:h-[15rem]", "bg-mint lg:h-[21rem]", "bg-coral lg:h-[28rem]", "bg-leaf lg:h-[36rem]"];

export default function Stairs() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 64rem)", () => {
        gsap.from("[data-stair]", { yPercent: 101, stagger: 0.25, ease: "none", scrollTrigger: { trigger: root.current, start: "top 55%", end: "bottom bottom", scrub: 0.6 } });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-white px-5 py-20 lg:flex lg:h-svh lg:min-h-[48rem] lg:items-end lg:px-0 lg:py-0">
      <Heading lines={services.stepsTitle} className="lg:absolute lg:top-[7.5rem] lg:left-[5.4vw]" />
      <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-0 lg:flex lg:w-full lg:items-end lg:gap-0">
        {services.steps.map((s, i) => (
          <li key={s.name} data-stair className={`rounded-[2rem] p-7 lg:flex-1 lg:rounded-none lg:rounded-t-[3rem] lg:p-[2.4rem] ${look[i]}`}>
            <h3 className="text-3xl font-medium tracking-tight lg:text-[2.6rem] lg:leading-tight">{s.name}</h3>
            <p className="mt-3 text-base leading-normal font-medium lg:text-[1.15rem]">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
