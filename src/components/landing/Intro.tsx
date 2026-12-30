import type { CSSProperties } from "react";
import { angles, leaf, middle, outline } from "./clover";
import Opening3D from "./Opening3D";

// The opening animation: </> is drawn, a clover grows around it, fills the screen and opens as a window
// onto the page. The page is already there underneath, so search engines and slow phones never wait.
// Phones play the light version drawn here (timing: "Opening animation" in home.css). Computers get
// the 3D clover in opening3d.ts, unless it has not arrived in time; then they play the light one too.

// Runs before the first paint: once per visit, and never for people who switched off animation.
// Any tap, scroll or key skips it.
const start = `(function(){try{
if(sessionStorage.getItem("intro")||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
sessionStorage.setItem("intro","1");
var d=document.documentElement,e=["pointerdown","wheel","touchmove","keydown"];
function end(){d.removeAttribute("data-opening");e.forEach(function(n){removeEventListener(n,end)})}
function light(){if(d.dataset.opening=="wait"){d.dataset.opening="light";setTimeout(end,2000)}}
e.forEach(function(n){addEventListener(n,end,{passive:true})});
d.dataset.opening="wait";setTimeout(light,matchMedia("(min-width: 64rem) and (pointer: fine)").matches?1600:300);addEventListener("opening-light",light);
setTimeout(end,6000)
}catch(x){}})()`;

const at = (i: number) => ({ "--i": i }) as CSSProperties;

export default function Intro() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: start }} />
      <div aria-hidden className="opening">
        <svg className="opening-art">
          <rect className="opening-ink" width="100%" height="100%" />
          <g className="opening-clover">
            <g fill="#94e88c">
              {angles.map((r, i) => (
                <g key={r} transform={`rotate(${r}) translate(0 -6)`}><path className="opening-leaf" style={at(i)} d={leaf} /></g>
              ))}
              <path className="opening-leaf" style={at(3)} d={middle} />
            </g>
            <g className="opening-code" fill="none" strokeWidth="14.5" strokeLinecap="round" strokeLinejoin="round">
              <path className="opening-left" d="M-26 -23L-49 0L-26 23" />
              <path className="opening-right" d="M28 -23L51 0L28 23" />
              <path className="opening-slash opening-stem" pathLength={1} d="M9 -27L-22 98" />
              <path className="opening-slash" pathLength={1} d="M9 -27L-10.5 51.6" />
            </g>
            <g strokeWidth="5" strokeLinecap="round">
              {Array.from({ length: 12 }, (_, i) => (
                <g key={i} transform={`rotate(${i * 30 + 15})`}><path className="opening-spark" stroke={["#fda488", "#b9fdb1", "#e9e9e9"][i % 3]} d="M0 -104V-118" /></g>
              ))}
            </g>
          </g>
          {/* A green sheet with a clover-shaped hole that grows until the page is clear. */}
          <g className="opening-window">
            <path fill="#94e88c" fillRule="evenodd" d={`M-60000 -60000H60000V60000H-60000Z${outline}`} />
          </g>
        </svg>
        <Opening3D />
        <p className="opening-name">
          {[..."Code Clover"].map((c, i) => <span key={i} style={at(i)}>{c === " " ? "\u00a0" : c}</span>)}
        </p>
      </div>
    </>
  );
}
