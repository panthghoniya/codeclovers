"use client";

import { useEffect } from "react";

const id = "GTM-N23B3LZ2";
const WAIT = 4000;
const signs = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll"] as const;

let loaded = false;

function load() {
  if (loaded) return;
  loaded = true;
  const w = window as unknown as { dataLayer?: unknown[] };
  const layer = (w.dataLayer ??= []);
  // Google's tags expect the "arguments" object here, not a plain array.
  function gtag(..._: unknown[]) {
    void _;
    // eslint-disable-next-line prefer-rest-params
    layer.push(arguments);
  }
  gtag("js", new Date());
  layer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${id}`;
  document.head.append(script);
}

/**
 * Google Tag Manager. It is heavy, so it waits for the visitor's first move or four seconds,
 * whichever comes first. "live" is false for local work and preview builds, which are not counted.
 */
export default function Analytics({ live }: { live: boolean }) {
  useEffect(() => {
    if (!live) return;
    const timer = setTimeout(start, WAIT);
    function stop() {
      clearTimeout(timer);
      signs.forEach((s) => window.removeEventListener(s, start));
    }
    function start() {
      stop();
      load();
    }
    signs.forEach((s) => window.addEventListener(s, start, { passive: true }));
    return stop;
  }, [live]);
  return null;
}
