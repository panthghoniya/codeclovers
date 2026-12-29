"use client";

import { useRef } from "react";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { work } from "@/work-content";
import { Heading } from "./ui";

gsap.registerPlugin(useGSAP, MotionPathPlugin, ScrollTrigger);

const PATH = "M-10 250C70 250 90 210 170 200C300 184 330 60 480 60C640 60 660 220 810 220C960 220 990 50 1130 50C1260 50 1330 130 1450 120";
// Where each step sits on the line, in the 1440 x 460 drawing.
const stops = [{ x: 170, y: 200 }, { x: 480, y: 60 }, { x: 810, y: 220 }, { x: 1130, y: 50 }];

/** Pinned on desktop: a dot runs along the line and wakes each step as it passes. */
export default function WorkProcess() {
  const root = useRef<HTMLElement>(null);
  const line = useRef<SVGPathElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 64rem)", () => {
        const path = line.current!;
        const length = path.getTotalLength();
        const progressAt = (x: number) => {
          let [low, high] = [0, length];
          for (let i = 0; i < 20; i++) {
            const mid = (low + high) / 2;
            if (path.getPointAtLength(mid).x < x) low = mid;
            else high = mid;
          }
          return low / length;
        };
        const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.6 } });
        tl.fromTo(path, { strokeDashoffset: 1 }, { strokeDashoffset: 0, autoRound: false, duration: 1 }, 0);
        tl.fromTo("[data-dot]", { opacity: 1 }, { motionPath: { path, align: path, alignOrigin: [0.5, 0.5] }, duration: 1 }, 0);
        gsap.utils.toArray<HTMLElement>("[data-step]").forEach((step, i) => {
          const at = progressAt(stops[i].x);
          tl.fromTo(step, { opacity: 0.18, y: 24 }, { opacity: 1, y: 0, duration: 0.08 }, at - 0.05);
          tl.fromTo(`[data-stop="${i}"]`, { attr: { r: 5 } }, { attr: { r: 11 }, fill: "#94e88c", duration: 0.05 }, at - 0.02);
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative bg-white motion-safe:lg:h-[260vh]">
      <div className="px-5 py-20 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:overflow-hidden lg:px-0 lg:pt-[7.5rem] lg:pb-0">
        <Heading lines={work.processTitle} className="max-lg:text-[10.4vw] lg:px-[5.4vw]" />
        <div className="relative mt-10 lg:mt-[1.5rem] lg:aspect-[1440/460] lg:w-full">
          <svg aria-hidden viewBox="0 0 1440 460" className="absolute inset-0 hidden h-full w-full overflow-visible fill-none stroke-ink stroke-[1.4] lg:block">
            <path ref={line} d={PATH} pathLength={1} strokeDasharray={1} />
            {stops.map((s, i) => <circle key={i} data-stop={i} cx={s.x} cy={s.y} r={11} className="fill-white" />)}
            <circle data-dot r="9" className="fill-ink opacity-0" stroke="none" />
          </svg>
          <ol className="grid gap-10 border-l border-ink pl-7 sm:grid-cols-2 lg:block lg:border-0 lg:pl-0">
            {work.process.map((s, i) => (
              <li
                key={s.title}
                className="relative lg:absolute lg:top-(--y) lg:left-(--x) lg:w-[17rem] lg:even:w-[11rem]"
                style={{ "--x": `${(stops[i].x / 1440) * 100 - 1}%`, "--y": `${((stops[i].y + 42) / 460) * 100}%` } as React.CSSProperties}
              >
                <span aria-hidden className="absolute top-2 -left-[2.15rem] size-3.5 rounded-full border border-ink bg-leaf sm:max-lg:even:hidden lg:hidden" />
                <div data-step>
                  <h3 className="text-2xl font-medium tracking-tight lg:text-[2.1rem] lg:leading-tight">{s.title}</h3>
                  <p className="mt-2 text-base leading-normal font-medium lg:text-[1.15rem]">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
