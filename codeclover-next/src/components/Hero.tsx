"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { content } from "@/content";
import { heroDrawings, Sketch } from "./art";
import { Phone, WeekScreen } from "./phone";
import { PillButton } from "./ui";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const { hero, cta } = content;

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  // The second headline line rolls to the next word while the drawing cross-fades.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const words = gsap.utils.toArray<HTMLElement>("[data-word]");
        const drawings = gsap.utils.toArray<SVGGElement>("[data-drawing]");
        gsap.set(words, { yPercent: (i) => (i ? 105 : 0), opacity: 1 });

        const tl = gsap.timeline({ repeat: -1 });
        words.forEach((word, i) => {
          const n = (i + 1) % words.length;
          const at = 1 + i * 1.5;
          tl.to(word, { yPercent: -105, duration: 0.5, ease: "power2.inOut" }, at)
            .fromTo(words[n], { yPercent: 105, color: "#b5b5b5" }, { yPercent: 0, color: "#0b0b0b", duration: 0.5, ease: "power2.inOut", immediateRender: false }, at)
            .to(drawings[i], { opacity: 0, duration: 0.35 }, at)
            .fromTo(drawings[n], { opacity: 0 }, { opacity: 1, duration: 0.45, immediateRender: false }, at + 0.1);
        });
        ScrollTrigger.create({ trigger: root.current, start: "top bottom", end: "bottom top", onToggle: (s) => (s.isActive ? tl.play() : tl.pause()) });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-x-clip px-5 pt-32 lg:h-[72rem] lg:px-[5.4vw] lg:pt-[12.1rem]">
      <h1 className="display relative z-10">
        <span className="sr-only">{`${hero.line} ${hero.words.join(", ")}`}</span>
        <span aria-hidden className="block">{hero.line}</span>
        <span aria-hidden className="relative block h-[1em] overflow-hidden">
          {hero.words.map((word, i) => (
            <span key={word} data-word className={`absolute inset-x-0 top-0 block ${i ? "opacity-0" : ""}`}>{word}</span>
          ))}
        </span>
      </h1>
      <p className="relative z-10 mt-6 max-w-[25rem] text-base leading-normal font-medium lg:mt-9 lg:max-w-[29rem] lg:text-[1.15rem]">{hero.text}</p>
      <div className="relative z-10 mt-7 lg:mt-9"><PillButton {...cta} /></div>

      <svg
        aria-hidden
        viewBox="700 200 740 860"
        className="mx-auto mt-8 block w-full max-w-xl overflow-visible lg:absolute lg:top-[12.5rem] lg:right-0 lg:mt-0 lg:w-[46.25rem] lg:max-w-none"
      >
        <Phone x={790} y={290} scale={1.2}><WeekScreen /></Phone>
        {heroDrawings.map((d, i) => (
          <g key={i} data-drawing opacity={i ? 0 : 1}><Sketch transform="scale(1.582)" strokeWidth={1.05}>{d}</Sketch></g>
        ))}
      </svg>
    </section>
  );
}
