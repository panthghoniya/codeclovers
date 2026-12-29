"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Contents list beside the article. A line fills as you read, and the current part is marked. */
export default function ArticleNav({ items }: { items: { id: string; label: string }[] }) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(items[0].id);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 64rem)", () => {
        gsap.fromTo("[data-progress]", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: document.querySelector("[data-article]"), start: "top 40%", end: "bottom 60%", scrub: true } });
        items.forEach(({ id }) => {
          const el = document.getElementById(id);
          if (el) ScrollTrigger.create({ trigger: el, start: "top 40%", end: "bottom 40%", onToggle: (self) => self.isActive && setActive(id) });
        });
      });
    },
    { scope: root },
  );

  return (
    <nav ref={root} aria-label="In this article" className="hidden lg:sticky lg:top-[8.5rem] lg:block lg:w-[19rem] lg:shrink-0 lg:self-start">
      <div className="relative pl-[1.8rem]">
        <span aria-hidden className="absolute inset-y-0 left-0 w-[3px] rounded-full bg-black/10" />
        <span aria-hidden data-progress className="absolute inset-y-0 left-0 w-[3px] origin-top rounded-full bg-ink" />
        <ul className="grid gap-[1rem] text-[1.15rem] leading-snug font-medium">
          {items.map((i) => (
            <li key={i.id}><a href={`#${i.id}`} aria-current={active === i.id || undefined} className={`transition-colors duration-300 hover:text-ink ${active === i.id ? "" : "text-ink/60"}`}>{i.label}</a></li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
