"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { projects, work } from "@/work-content";
import BrowserWindow from "./BrowserWindow";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const windows = work.fan.map((name) => projects.find((p) => p.name === name)!);
const middle = (windows.length - 1) / 2;

/** Browser windows that deal out like cards on load, then spread flat with the scroll. */
export default function WorkFan() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-window]");
      const side = (i: number) => i - middle;
      const fanned = {
        xPercent: (i: number) => side(i) * 34,
        yPercent: (i: number) => side(i) ** 2 * 5,
        rotation: (i: number) => side(i) * 6,
      };
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: reduce)", () => void gsap.set(cards, fanned));
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // No fade here: the picture has to be visible at once for the page to count as loaded.
        gsap.fromTo(cards, { yPercent: 14, rotation: 0, xPercent: 0 }, { ...fanned, duration: 1.1, ease: "power3.out", stagger: { each: 0.06, from: "center" } });
        // The scroll moves the wrappers, so it never fights the opening animation.
        gsap.to("[data-spread]", {
          xPercent: (i) => side(i) * 30, yPercent: (i) => side(i) ** 2 * -5, rotation: (i) => side(i) * -6, ease: "none",
          scrollTrigger: { trigger: root.current, start: "top 45%", end: "bottom top", scrub: 0.6 },
        });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative mx-auto mt-14 h-[42vw] w-[62vw] lg:mt-[4.5rem] lg:h-[23rem] lg:w-[37rem]">
      {windows.map((p, i) => (
        <div key={p.name} data-spread className="absolute inset-x-0 top-0" style={{ zIndex: 10 - Math.abs(i - middle) }}>
          <div data-window>
            <BrowserWindow image={p.image} url={p.url} alt="" sizes="(min-width: 64rem) 42vw, 62vw" first={i === middle} />
          </div>
        </div>
      ))}
    </div>
  );
}
