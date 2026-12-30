"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { services } from "@/pages-content";
import { serviceScenes } from "./ServiceScenes";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const count = services.list.length;

/** Desktop: pinned, and the scroll walks through the list while the drawing changes. Phones: plain cards. */
export default function ServiceShowcase() {
  const root = useRef<HTMLElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 64rem)", () => {
        trigger.current = ScrollTrigger.create({
          trigger: root.current, start: "top top", end: "bottom bottom",
          onUpdate: (self) => setActive(Math.min(count - 1, Math.floor(self.progress * count))),
        });
      });
    },
    { scope: root },
  );

  const jump = (i: number) => {
    const st = trigger.current;
    if (st && window.matchMedia("(min-width: 64rem)").matches) window.scrollTo(0, st.start + ((i + 0.5) / count) * (st.end - st.start));
  };

  return (
    <section ref={root} aria-label="Services" className="relative px-5 pb-20 lg:h-[440vh] lg:px-[5.4vw] lg:pb-0">
      <ul className="grid gap-12 sm:grid-cols-2 sm:gap-6 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:gap-[1.1rem] lg:pt-[4rem]">
        {services.list.map((s, i) => {
          const on = active === i;
          const { art, panel } = serviceScenes[s.scene];
          return (
            <li key={s.name} className="flex flex-col-reverse justify-end lg:block lg:w-[46%]">
              <div className="mt-5 lg:mt-0">
                <h2 className={`text-3xl leading-[1.05] font-medium tracking-tight transition-colors duration-500 lg:text-[3.2rem] ${on ? "" : "lg:text-ink/45 lg:hover:text-ink"}`}>
                  <button type="button" onClick={() => jump(i)} aria-current={on || undefined} className="text-left max-lg:pointer-events-none lg:cursor-pointer">{s.name}</button>
                </h2>
                <div className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out motion-reduce:transition-none ${on ? "lg:grid-rows-[1fr]" : "lg:grid-rows-[0fr] lg:opacity-0"}`}>
                  <p className="overflow-hidden text-base leading-normal font-medium lg:max-w-[27rem] lg:text-[1.25rem]"><span className="block pt-2 lg:pt-[0.8rem] lg:pb-[0.6rem]">
                    {s.text}
                    {s.page && <Link href={`/services/${s.page}`} tabIndex={on ? undefined : -1} className="mt-2 block w-fit underline underline-offset-4">More about {s.name.toLowerCase().replace("erp", "ERP").replace("shopify", "Shopify").replace("seo", "SEO")}</Link>}
                  </span></p>
                </div>
              </div>
              <div
                className={`grid aspect-[5/4] place-items-center rounded-[2rem] p-6 lg:absolute lg:top-[7.5rem] lg:right-0 lg:bottom-[3rem] lg:aspect-auto lg:w-[47%] lg:rounded-[3rem] lg:p-[3rem] lg:transition-[opacity,scale] lg:duration-500 motion-reduce:transition-none ${panel} ${on ? "" : "lg:scale-[0.96] lg:opacity-0"}`}
              >
                <svg aria-hidden viewBox="0 0 420 340" className={`w-full overflow-visible lg:transition-[translate,rotate] lg:duration-700 lg:ease-out motion-reduce:transition-none ${on ? "" : "lg:translate-y-[3rem] lg:-rotate-6"}`}>{art}</svg>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
