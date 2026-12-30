"use client";

import { useEffect, useRef } from "react";

/** Fetches the 3D opening on computers, only while the opening is waiting for it. See Intro.tsx. */
export default function Opening3D() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const { dataset } = document.documentElement;
    if (dataset.opening !== "wait" || !window.matchMedia("(min-width: 64rem) and (pointer: fine)").matches) return;
    const light = () => window.dispatchEvent(new Event("opening-light"));
    import("./opening3d").then(({ play }) => dataset.opening === "wait" && canvas.current && play(canvas.current)).catch(light);
  }, []);

  return <canvas ref={canvas} className="opening-canvas" />;
}
