"use client";

import { useEffect, useRef, useState } from "react";
import { content } from "@/content";
import { Heading } from "./ui";

export default function Faq({ items = content.faqs }: { items?: { q: string; a: string }[] }) {
  const [open, setOpen] = useState(0);
  const section = useRef<HTMLElement>(null);

  // Keep the section pinned at its last line, even if an answer makes it taller than the screen.
  useEffect(() => {
    const el = section.current!;
    const update = () => (el.style.top = `${Math.min(0, window.innerHeight - el.offsetHeight)}px`);
    const observer = new ResizeObserver(update);
    observer.observe(el);
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section ref={section} className="sticky min-h-svh px-5 pt-24 pb-16 lg:flex lg:px-[5.4vw] lg:pt-[7.5rem]">
      <Heading lines={[content.faqTitle]} className="mb-10 lg:w-[34%] lg:shrink-0" />
      <div className="flex-1 border-t border-black/15">
        {items.map(({ q, a }, i) => {
          const isOpen = open === i;
          return (
            <div key={q} className="border-b border-black/15">
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left text-xl font-medium lg:py-[1.6rem] lg:text-[1.75rem] lg:leading-tight"
                >
                  {q}
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white">
                    <svg aria-hidden viewBox="0 0 12 12" className={`size-3.5 fill-none stroke-ink stroke-[1.5] transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}><path d="M2 4l4 4 4-4" /></svg>
                  </span>
                </button>
              </h3>
              <div id={`faq-${i}`} inert={!isOpen} className={`grid transition-[grid-template-rows] duration-400 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <div className="overflow-hidden">
                  <p className="max-w-[33rem] pb-8 text-base leading-normal font-medium lg:text-[1.15rem]">{a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
