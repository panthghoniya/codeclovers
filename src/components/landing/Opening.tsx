"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { createWaves, headerLogo, run } from "./waves";

/** Runs the parts of the opening that need code. Intro.tsx explains the steps. */
export default function Opening() {
  const waves = useRef<HTMLCanvasElement>(null);
  const clover = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const { dataset } = document.documentElement;
    if (dataset.opening !== "wait" && dataset.opening !== "light") return;
    let sheet: ReturnType<typeof createWaves> | undefined;
    // A moment later, so that the page itself is ready first.
    const timer = setTimeout(() => {
      if (!dataset.opening) return;
      try {
        sheet = createWaves(waves.current!);
      } catch {
        return; // no WebGL: Intro.tsx fades the opening out
      }
      if (dataset.opening !== "wait" || !window.matchMedia("(min-width: 64rem) and (pointer: fine)").matches) return;
      import("./opening3d")
        .then(({ play }) => dataset.opening === "wait" && play(clover.current!, sheet!))
        .catch(() => window.dispatchEvent(new Event("opening-light")));
    }, 60);

    // The light version: the drawn clover flies to the header while the waves open.
    const reveal = (e: Event) => {
      if (!sheet) return;
      const { draw, open, stop } = sheet;
      e.preventDefault();
      const art = document.querySelector<SVGElement>(".opening-clover")!;
      const box = art.getBoundingClientRect();
      const to = headerLogo();
      const tl = gsap.timeline({ paused: true });
      open(tl, 0);
      tl.to(".opening-name", { opacity: 0, duration: 0.2 }, 0)
        .to(art, { x: to.x - box.left - box.width / 2, y: to.y - box.top - box.height / 2, scale: (to.unit * 240) / box.width, rotation: 360, duration: 0.9, ease: "power3.inOut" }, 0.25)
        .to(".opening", { opacity: 0, duration: 0.12 }, 1.17);
      dataset.opening = "open";
      run(tl, () => (draw(), dataset.opening === "open"), () => {
        stop();
        gsap.set([".opening", ".opening-name", art], { clearProps: "all" });
      });
    };
    window.addEventListener("opening-reveal", reveal, { once: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener("opening-reveal", reveal);
    };
  }, []);

  return (
    <>
      <canvas ref={waves} className="opening-layer" />
      <canvas ref={clover} className="opening-layer opening-3d" />
    </>
  );
}
