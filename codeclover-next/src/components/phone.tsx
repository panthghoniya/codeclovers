// The tilted phone and its screens, drawn as SVG so they stay sharp at any size.
import type { ReactNode } from "react";
import { INK, MINT, CORAL } from "./art";

const TILT = {
  steep: "matrix(.99 -.14 .254 .967 0 0)",
  soft: "matrix(.998 -.06 .17 .985 0 0)",
};

type TProps = { x: number; y: number; s?: number; w?: number; c?: string; a?: "start" | "middle" | "end"; children: ReactNode };
export const T = ({ x, y, s = 10, w = 500, c = INK, a = "start", children }: TProps) => (
  <text x={x} y={y} fontSize={s} fontWeight={w} fill={c} textAnchor={a}>{children}</text>
);
export const Box = ({ x, y, w, h, r = 12, f = "#fff" }: { x: number; y: number; w: number; h: number; r?: number; f?: string }) => (
  <rect x={x} y={y} width={w} height={h} rx={r} fill={f} />
);
const GREY = "#9a9a9a";
const Tag = ({ x, y, w, f = MINT, children }: { x: number; y: number; w: number; f?: string; children: ReactNode }) => (
  <><Box x={x} y={y} w={w} h={19} r={9.5} f={f} /><T x={x + w / 2} y={y + 13} s={9.5} a="middle">{children}</T></>
);
const Case = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`} fill="none" stroke={GREY}><rect y="6" width="28" height="19" rx="2" /><path d="M9 6V2h10v4M0 14q14 6 28 0" /></g>
);

export function Phone({ x, y, scale = 1, tilt = "steep", children }: { x: number; y: number; scale?: number; tilt?: keyof typeof TILT; children: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale}) ${TILT[tilt]}`}>
      <rect x="-11" y="5" width="300" height="620" rx="46" fill="#b9b9b9" />
      <rect x="-6" y="3" width="300" height="620" rx="46" fill="#c6c6c6" />
      <rect width="300" height="620" rx="46" fill="#d3d3d3" />
      <rect x="9" y="9" width="282" height="602" rx="38" fill="#f5f5f5" />
      {children}
      <path d="M66 8H234Q226 10 225 18Q223 32 208 32H92Q77 32 75 18Q74 10 66 8Z" fill="#d3d3d3" />
      <path d="M134 18H168" stroke="#b0b0b0" strokeWidth="3" strokeLinecap="round" />
      <T x={32} y={30} s={10} w={600}>9:41</T>
      <g fill={INK}><path d="M236 29v-3h2v3zM239.500 29v-5h2v5zM243 29v-7h2v7z" /><path d="M249 24q5-4 10 0l-5 5z" /><rect x="262" y="22" width="13" height="7" rx="2" /></g>
    </g>
  );
}

const HomeBar = () => <rect x="95" y="600" width="110" height="4" rx="2" fill={INK} />;

export function WeekScreen() {
  const days = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
  return (
    <>
      <path d="M9 47Q9 9 47 9H253Q291 9 291 47V152Q291 170 273 170H27Q9 170 9 152Z" fill="#fff" />
      <T x={26} y={64} s={11.5}>Today</T>
      <Box x={104} y={49} w={48} h={22} r={11} f={INK} /><T x={128} y={64} a="middle" c="#fff">Week</T><T x={176} y={64} a="middle" c="#c4c4c4">Month</T>
      <g fill="none" stroke={INK}><path d="M226 65q3-2 3-8 1-5 5-5t5 5q0 6 3 8zM232 67q2 3 4 0" /><circle cx="262" cy="60" r="7" /><circle cx="262" cy="60" r="2.500" /></g>
      {days.map((d, i) => (
        <g key={d}><T x={38 + i * 37} y={112} a="middle">{d}</T>{i === 4 && <circle cx={38 + i * 37} cy="131" r="7" fill={CORAL} />}<T x={38 + i * 37} y={135} a="middle">{i + 6}</T></g>
      ))}
      <rect x="246" y="98" width="28" height="48" rx="14" fill="none" stroke="#ddd" />
      <T x={26} y={204} s={13} w={600}>Feb 12 • Kick-off</T><T x={26} y={220} c={GREY}>Goals, pages and budget</T><T x={268} y={204} s={13}>›</T>
      <rect x="24" y="234" width="252" height="80" rx="14" fill="#f9f9f9" stroke="#e8e8e8" />
      <Tag x={36} y={245} w={92}>2:00pm–3:00pm</Tag><T x={36} y={284} s={13} w={600}>Design Review</T><T x={36} y={300} c={GREY}>Homepage and product pages</T>
      <rect x="24" y="326" width="252" height="68" rx="14" fill="#f9f9f9" stroke="#e8e8e8" />
      <Tag x={36} y={338} w={92} f={CORAL}>4:00pm–5:00pm</Tag><T x={36} y={378} s={13} w={600}>Speed Check</T>
      <T x={26} y={428} s={13} w={600}>Feb 13 • Build day</T><circle cx="156" cy="423" r="6" fill="#f47c5d" /><T x={26} y={444} c={GREY}>Store setup</T>
      <T x={26} y={468} w={600}>No calls booked</T>
      <T x={26} y={508} s={13} w={600}>Feb 14 • Launch</T><T x={26} y={524} c={GREY}>Your site goes live</T>
      <Tag x={36} y={546} w={96}>9:00am–10:00am</Tag>
      <circle cx="258" cy="540" r="19" fill={INK} /><path d="M253 540h10M258 535v10" stroke="#fff" />
      <HomeBar />
    </>
  );
}

export function CalendarScreen() {
  const marks: Record<number, string> = { 10: CORAL, 14: CORAL, 16: MINT, 21: MINT, 24: MINT, 29: CORAL };
  return (
    <>
      <T x={24} y={60} s={15}>‹</T><T x={150} y={58} a="middle" s={9.5}>Plan your project</T><T x={274} y={58} a="end">Next</T>
      <T x={150} y={92} s={15} w={600} a="middle">When do you want</T><T x={150} y={110} s={15} w={600} a="middle">to launch?</T>
      <Box x={24} y={126} w={252} h={54} /><Case x={38} y={139} /><T x={82} y={150} w={600}>New website design</T><T x={82} y={163} w={600}>and build</T>
      <Box x={24} y={190} w={252} h={232} /><T x={38} y={214} s={11} w={600}>Feb 2026</T>
      {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d, i) => <T key={d} x={46 + i * 35} y={240} s={9} a="middle">{d}</T>)}
      {Array.from({ length: 28 }, (_, i) => {
        const [x, y] = [46 + (i % 7) * 35, 270 + Math.floor(i / 7) * 36];
        const f = i + 1 === 10 ? "#7fe876" : marks[i + 1];
        return <g key={i}>{f && <circle cx={x} cy={y - 3} r={i + 1 === 10 ? 13 : 7} fill={f} />}<T x={x} y={y} s={9} a="middle">{i + 1}</T></g>;
      })}
      <T x={30} y={462} s={12} w={600}>Feb 10, 2026</T><Tag x={208} y={446} w={62}>Available</Tag>
      <T x={30} y={490} s={11.5} c="#444">A good week to start. Design, build</T><T x={30} y={507} s={11.5} c="#444">and testing all fit before your</T><T x={30} y={524} s={11.5} c="#444">launch date.</T>
      <HomeBar />
    </>
  );
}

export function UpdateScreen() {
  const lines = ["Your homepage design is ready to", "review. We kept the menu short, moved", "your best sellers to the top and made", "the order button easy to reach with", "one thumb. Leave a comment on", "anything you would like to change", "and we will update it before the", "build starts. Next up: product pages,", "contact page and mobile menu."];
  return (
    <>
      <T x={26} y={60} s={15}>‹</T><T x={28} y={106} s={21} w={600}>Design update</T><T x={28} y={124} s={11} c={GREY}>Wednesday</T><Tag x={222} y={90} w={50} f="#ececec">New</Tag>
      {lines.map((l, i) => <T key={l} x={28} y={156 + i * 18} s={12} c="#555">{l}</T>)}
      <T x={28} y={346} s={15} w={600}>Ready for you:</T>
      {["Homepage", "Mobile view", "Colours", "Menu"].map((l, i) => {
        const [x, y] = [28 + (i % 2) * 124, 362 + Math.floor(i / 2) * 36];
        return <g key={l}><Box x={x} y={y} w={112} h={27} r={13} /><circle cx={x + 16} cy={y + 13.5} r="6" fill={MINT} /><T x={x + 30} y={y + 17}>{l}</T></g>;
      })}
    </>
  );
}

export function DetailsScreen() {
  return (
    <>
      <T x={24} y={60} s={15}>‹</T><T x={150} y={58} a="middle" s={9.5}>Book a call</T><T x={274} y={58} a="end">Done</T>
      <T x={150} y={94} s={16} w={600} a="middle">Choose a time that</T><T x={150} y={113} s={16} w={600} a="middle">works for you</T>
      <Box x={24} y={132} w={252} h={56} /><Case x={38} y={146} /><T x={82} y={157} s={11} w={600}>Design review with</T><T x={82} y={171} s={11} w={600}>Code Clover</T>
      <Box x={24} y={200} w={252} h={56} /><rect x="38" y="215" width="27" height="25" rx="3" fill="none" stroke={GREY} /><path d="M38 223h27" stroke={GREY} /><T x={82} y={232} s={11} w={600}>Feb 24, 2026</T><Tag x={204} y={218} w={60}>Free</Tag>
      <Box x={24} y={270} w={252} h={92} /><T x={88} y={312} s={21} w={600} a="middle">06:00</T><T x={150} y={310} s={18} a="middle">–</T><T x={212} y={312} s={21} w={600} a="middle">07:00</T><T x={150} y={344} s={11} a="middle">Video call</T>
      <Box x={24} y={376} w={252} h={48} /><T x={38} y={404} s={11.5}>Homepage design feedback</T><T x={262} y={450} a="end" s={11}>Reminder ›</T>
    </>
  );
}

export function LaunchScreen() {
  return (
    <>
      <T x={26} y={60} s={15}>‹</T><T x={272} y={60} s={14} a="end">⋮</T><T x={150} y={90} s={17} w={600} a="middle">Launch Day</T>
      <Box x={24} y={110} w={252} h={58} /><Case x={38} y={125} /><T x={82} y={136} s={11} w={600}>Final checks and</T><T x={82} y={150} s={11} w={600}>go live</T>
      <Box x={24} y={178} w={252} h={56} /><rect x="38" y="193" width="27" height="25" rx="3" fill="none" stroke={GREY} /><path d="M38 201h27" stroke={GREY} /><T x={82} y={210} s={11} w={600}>Feb 24, 2026</T><Tag x={200} y={196} w={64}>On track</Tag>
      <Box x={24} y={248} w={252} h={94} /><T x={88} y={292} s={23} w={600} a="middle">11:00</T><T x={150} y={290} s={20} a="middle">–</T><T x={212} y={292} s={23} w={600} a="middle">12:00</T><circle cx="116" cy="320" r="5" fill="#7fe876" /><T x={128} y={324} s={11} w={600}>Go-live hour</T>
      {["Domain connected", "Tested on mobile", "Google Search set up", "Backup saved"].map((l, i) => (
        <g key={l}><circle cx="42" cy={376 + i * 28} r="6" fill="none" stroke={INK} /><path d={`M39 ${376 + i * 28}l2 2.500 4-5`} fill="none" stroke={INK} /><T x={58} y={380 + i * 28} s={11}>{l}</T></g>
      ))}
      <T x={30} y={522} s={15} w={600}>Your team</T>
      <circle cx="44" cy="556" r="14" fill={INK} /><T x={44} y={560} a="middle" c="#fff" w={600}>CC</T><T x={68} y={560} s={12} w={600}>Code Clover</T><circle cx="146" cy="556" r="6" fill="#7fe876" />
      <HomeBar />
    </>
  );
}
