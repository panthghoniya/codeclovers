"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Every scroll animation on the page. Sections opt in with data-* attributes. */
export default function Animations() {
  // Smooth scrolling, driven by GSAP's clock so both stay in step. Touch screens already scroll
  // smoothly, so only devices with a mouse download it.
  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: no-preference) and (pointer: fine)").matches) return;
    let stop = () => {};
    let left = false;
    import("lenis").then(({ default: Lenis }) => {
      if (left) return;
      const lenis = new Lenis({ anchors: true, stopInertiaOnNavigate: true });
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      stop = () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });
    return () => {
      left = true;
      stop();
    };
  }, []);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Headings: each line slides up from behind a mask, grey to black.
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((heading) => {
        gsap.from(heading.querySelectorAll("[data-line]"), {
          yPercent: 105, color: "#a8a8a8", duration: 0.9, stagger: 0.12, ease: "power3.out",
          scrollTrigger: { trigger: heading, start: "top 88%" },
        });
      });

      // Small pieces that fade up as they enter.
      gsap.utils.toArray<HTMLElement>("[data-fade]").forEach((el) => {
        gsap.from(el, { y: 60, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 92%" } });
      });

      if (document.querySelector("[data-intro]")) {
        // Intro: phone and text rise in, then the two curves draw themselves.
        gsap.from("[data-intro-item]", {
          y: 120, opacity: 0.1, ease: "none", stagger: 0.1,
          scrollTrigger: { trigger: "[data-intro]", start: "top 75%", end: "top 10%", scrub: 0.6 },
        });
        gsap.fromTo("[data-curve]", { strokeDashoffset: 1 }, {
          // GSAP rounds this to whole pixels by default, which would make the line jump in.
          strokeDashoffset: 0, autoRound: false, ease: "none", stagger: 0.08,
          scrollTrigger: { trigger: "[data-intro]", start: "top 60%", end: "bottom bottom", scrub: 0.6 },
        });
      }

      // Cards: the one underneath shrinks and fades while the next slides over it.
      const layers = gsap.utils.toArray<HTMLElement>("[data-layer]");
      layers.slice(0, -1).forEach((layer, i) => {
        const inner = layer.querySelector("[data-layer-inner]");
        const st = { trigger: layers[i + 1], start: "top bottom", end: "top 15%", scrub: true };
        gsap.to(inner, { scale: 0.975, transformOrigin: "50% 0%", ease: "none", scrollTrigger: st });
        gsap.to(layer.querySelector("[data-layer-content]"), { opacity: 0.35, ease: "none", scrollTrigger: { ...st, start: "top 60%" } });
      });
    });

    mm.add("(prefers-reduced-motion: no-preference) and (min-width: 64rem)", () => {
      const track = document.querySelector<HTMLElement>("[data-track]");
      if (!track) return; // home page only

      // Features: the heading fades as the phone climbs over it.
      gsap.to("[data-features-title]", {
        opacity: 0, ease: "none",
        scrollTrigger: { trigger: "[data-features]", start: "top -4%", end: "top -26%", scrub: true },
      });

      // Reviews: cards arrive from the right, then slide left while the section is pinned.
      gsap.from(track.children, {
        x: "18rem", opacity: 0, stagger: 0.12, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: "[data-reviews]", start: "top 45%" },
      });
      gsap.to(track, {
        x: () => -Math.max(0, track.scrollWidth - window.innerWidth), ease: "none",
        scrollTrigger: { trigger: "[data-reviews]", start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true },
      });
    });

    // Opening an FAQ answer changes the page height, so positions need measuring again.
    let height = document.body.offsetHeight;
    let timer: ReturnType<typeof setTimeout>;
    const observer = new ResizeObserver(() => {
      if (document.body.offsetHeight === height) return;
      height = document.body.offsetHeight;
      clearTimeout(timer);
      timer = setTimeout(() => ScrollTrigger.refresh(), 200);
    });
    observer.observe(document.body);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  });

  return null;
}
