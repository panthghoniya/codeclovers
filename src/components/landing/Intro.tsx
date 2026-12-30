import type { CSSProperties } from "react";
import { angles, leaf, middle } from "./clover";
import Opening from "./Opening";

// The opening animation: </> is drawn, a clover grows from it, and clover-shaped waves open onto the page
// while the clover flies to its place in the header. The page is already there underneath, so search
// engines and slow phones never wait. Phones play the light version drawn here (timing: "Opening
// animation" in home.css). Computers get the 3D clover in opening3d.ts; if it has not arrived in time
// they play the light one too. The waves are in waves.ts.

// Runs before the first paint: once per visit, and never for people who switched off animation.
// Any tap, scroll or key skips it.
const start = `(function(){try{
if(sessionStorage.getItem("intro")||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
sessionStorage.setItem("intro","1");
var d=document.documentElement,e=["pointerdown","wheel","touchmove","keydown"];
function end(){d.removeAttribute("data-opening");e.forEach(function(n){removeEventListener(n,end)})}
function reveal(){if(d.dataset.opening=="light"&&dispatchEvent(new Event("opening-reveal",{cancelable:true}))){d.dataset.opening="fade";setTimeout(end,300)}}
function light(){if(d.dataset.opening=="wait"){d.dataset.opening="light";setTimeout(reveal,800)}}
e.forEach(function(n){addEventListener(n,end,{passive:true})});
d.dataset.opening="wait";setTimeout(light,matchMedia("(min-width: 64rem) and (pointer: fine)").matches?1600:250);addEventListener("opening-light",light);
setTimeout(end,8000)
}catch(x){}})()`;

const at = (i: number) => ({ "--i": i }) as CSSProperties;

export default function Intro() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: start }} />
      <div aria-hidden className="opening">
        <Opening />
        <svg className="opening-clover" viewBox="-120 -120 240 240">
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
        </svg>
        <p className="opening-name">
          {[..."Code Clover"].map((c, i) => <span key={i} style={at(i)}>{c === " " ? "\u00a0" : c}</span>)}
        </p>
      </div>
    </>
  );
}
