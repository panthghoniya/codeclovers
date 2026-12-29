// Line drawings and small shapes. Everything is plain SVG.
import type { ReactNode, SVGProps } from "react";

export const INK = "#0b0b0b";
export const LEAF = "#94e88c";
export const MINT = "#b9fdb1";
export const CORAL = "#fda488";

export function Sketch(p: SVGProps<SVGGElement>) {
  return <g fill="none" stroke={INK} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" {...p} />;
}

export function Spark({ x, y, r = 8 }: { x: number; y: number; r?: number }) {
  const k = r * 0.24;
  return <path d={`M${x} ${y - r}Q${x + k} ${y - k} ${x + r} ${y}Q${x + k} ${y + k} ${x} ${y + r}Q${x - k} ${y + k} ${x - r} ${y}Q${x - k} ${y - k} ${x} ${y - r}Z`} />;
}

export function Star({ x, y, r }: { x: number; y: number; r: number }) {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = (i * Math.PI) / 5 - Math.PI / 2 - 0.12;
    const q = i % 2 ? r * 0.5 : r;
    return `${(x + q * Math.cos(a)).toFixed(1)},${(y + q * Math.sin(a)).toFixed(1)}`;
  });
  return <polygon points={pts.join(" ")} />;
}

export const Briefcase = ({ fill = "none" }: { fill?: string }) => (
  <g fill={fill}>
    <path d="M38 12Q40 0 60 0Q82 0 84 14M45 12Q47 6 60 6Q75 6 77 13" />
    <path d="M8 12L120 16Q124 16 123 21L117 84Q116 88 112 88L6 82Q2 82 2 77L4 16Q4 12 8 12Z" />
    <path d="M4 40Q34 58 58 59L70 60Q98 58 121 44" />
    <path d="M56 54h15v12H56zM59 66h10l-1 14h-10z" fill={LEAF} />
  </g>
);

export const Calendar = () => (
  <g>
    <path d="M20 14L112 6L122 84L14 98Q6 100 2 94Q16 80 20 14Z" fill="#fff" />
    <path d="M14 98L122 84" stroke={LEAF} strokeWidth={4} />
    <path d="M92 58L118 55L121 81L94 85Z" fill={MINT} stroke="none" />
    <path d="M18 36L115 27M15 62L118 53M46 26L40 92M72 23L68 89M96 21L94 85" />
    <circle cx="33" cy="12" r="5" /><circle cx="100" cy="6" r="5" />
    <path d="M50 46l5 7 11-15" />
  </g>
);

/** Hand with a pointing finger. Finger tip is at 0,0. */
export const Hand = () => (
  <g fill="#fff">
    <path d="M34 28L84 58Q104 78 92 96L70 104Q44 96 36 74L18 62Q12 54 22 50L38 56Q30 44 34 28Z" />
    <rect x="-6" y="-7" width="62" height="17" rx="8.5" transform="rotate(38)" />
    <rect x="28" y="16" width="38" height="15" rx="7.5" transform="rotate(42 28 16)" />
    <rect x="42" y="14" width="38" height="15" rx="7.5" transform="rotate(48 42 14)" />
    <path d="M56 46Q76 52 88 72" stroke="none" />
    {[0, 1, 2, 3].map((i) => <circle key={i} cx={74 + i * 7.5} cy={105 - i * 4} r="4" />)}
  </g>
);

export const PlaceTask = () => (
  <Sketch>
    <path d="M0 0H172M0 43H172M0 86H92M43 0V112M92 0V126H168M135 0V126M0 0V86" />
    <path d="M0 0H43V43H0Z" fill={MINT} />
    <g transform="rotate(-6 62 70)"><path d="M46 48H84V84L74 92H46Z" fill="#fff" /><path d="M53 60H76M53 69H72" /></g>
    <g transform="translate(80 40) scale(.95)"><Hand /></g>
    <Spark x={20} y={118} r={9} />
  </Sketch>
);

export const TapPhone = () => (
  <Sketch>
    <path d="M12 60Q-6 100 0 150Q14 166 40 156L44 100Z" fill="#fff" />
    <g transform="rotate(-10 60 90)"><rect x="18" y="26" width="84" height="132" rx="10" fill="#fff" /><rect x="26" y="40" width="68" height="104" fill={MINT} /><path d="M50 33H70" /></g>
    <path d="M44 74l10 10M60 66l2 13M38 92l13 1" />
    <g transform="rotate(-3 120 40)"><rect x="66" y="2" width="102" height="74" rx="5" fill="#fff" /><path d="M66 16H168M73 9h1M80 9h1M87 9h1M76 32H122M76 44H122M76 56H106" /><rect x="132" y="28" width="26" height="28" fill={MINT} /></g>
    <g transform="translate(66 92) scale(.95)"><Hand /></g>
    <Spark x={178} y={92} r={9} /><Spark x={164} y={110} r={7} /><Spark x={184} y={116} r={6} />
  </Sketch>
);

export const TaskList = () => (
  <Sketch>
    {[
      { x: 6, y: 0, r: 2, icon: <><rect x="11" y="11" width="17" height="12" rx="2" /><path d="M16 11V8h7v3" /></> },
      { x: 30, y: 33, r: 0, icon: <><rect x="11" y="7" width="18" height="18" fill={CORAL} /><path d="M16 12l8 8M24 12l-8 8" /></> },
      { x: 10, y: 66, r: 1, icon: <><rect x="11" y="7" width="18" height="18" fill={MINT} /><path d="M15 16l4 4 7-8" /></> },
    ].map((c) => (
      <g key={c.y} transform={`translate(${c.x} ${c.y}) rotate(${c.r})`}>
        <rect width="92" height="31" rx="4" fill="#fff" />{c.icon}<path d="M40 13H80M40 20H68" />
      </g>
    ))}
    <path d="M0 50q2 6 8 5" />
  </Sketch>
);

export const CalendarIcon = () => <Sketch><Calendar /><Spark x={132} y={18} r={8} /></Sketch>;

export const Burst = () => {
  const rays = Array.from({ length: 22 }, (_, i) => {
    const a = (i / 22) * Math.PI * 2 + 0.1;
    const [r1, r2] = [i % 2 ? 66 : 88, i % 3 ? 118 : 142];
    return `M${(150 + r1 * Math.cos(a)).toFixed(1)} ${(118 + r1 * Math.sin(a) * 0.85).toFixed(1)}L${(150 + r2 * Math.cos(a)).toFixed(1)} ${(118 + r2 * Math.sin(a) * 0.82).toFixed(1)}`;
  });
  return (
    <Sketch>
      <path d={rays.join("")} />
      <g fill="#fff">
        <path d="M132 112L134 168Q150 176 168 168L172 112Z" />
        <path d="M124 84Q122 118 136 126H166Q180 118 178 84Z" />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={123 + i * 14} y={70 + Math.abs(i - 1.5) * 2} width="14" height="30" rx="7" />)}
        <path d="M124 100Q144 92 160 102Q166 110 156 114Q142 110 134 116Q124 112 124 100Z" />
        <g transform="translate(130 10) rotate(-8)"><path d="M0 0H28L34 7V40H0Z" /><path d="M7 12H26M7 20H26M7 28H18" /></g>
        <g transform="translate(202 40) rotate(24)"><rect width="46" height="31" rx="3" /><path d="M0 2L23 19L46 2" /></g>
        <circle cx="206" cy="142" r="26" /><circle cx="206" cy="142" r="20" /><path d="M196 138L205 148L217 136" />
      </g>
      <g transform="translate(66 84) rotate(-8) scale(.46)" strokeWidth={3}><Briefcase fill="#fff" /></g>
      <Spark x={240} y={98} r={9} />
    </Sketch>
  );
};

/* ---------- hero drawings, one per headline word ---------- */

const Medal = () => (
  <>
    <path d="M518 172Q540 142 556 180Q576 236 552 304Q526 366 484 370Q440 366 445 306Q456 254 502 234" />
    <path d="M533 163Q548 180 552 214Q556 268 530 318Q508 358 482 360Q452 352 458 306Q468 268 506 246M518 172L533 163" />
    <path d="M734 262Q776 266 798 312Q816 350 800 392M740 274Q782 306 776 390M752 276Q792 316 788 390M770 388L800 392L797 404L768 400Z" />
    <circle cx="772" cy="444" r="42" fill="#e9e9e9" fillOpacity=".55" /><circle cx="772" cy="444" r="33" />
    <Star x={770} y={443} r={22} />
    <Spark x={840} y={393} r={8} /><Spark x={824} y={425} r={6} /><Spark x={859} y={441} r={11} />
  </>
);

const Business = () => (
  <>
    <path d="M725 187L741 184L734 208L728 206L733 191L725 193Z" />
    <path d="M768 247Q788 246 802 228Q818 240 838 238Q842 258 818 276Q790 282 768 247ZM802 228Q812 252 836 254" />
    <path d="M508 344Q538 354 573 352Q578 400 550 457Q514 446 478 432Q508 398 508 344Z" fill="#e9e9e9" fillOpacity=".6" />
    <path d="M517 362L532 366M544 368L560 368M512 384L530 388M512 398L548 402" />
    <g transform="translate(746 324) scale(1.02) rotate(5)" strokeWidth={1.2}><Briefcase fill="rgba(240,240,240,.75)" /></g>
    <circle cx="485" cy="282" r="7" /><circle cx="510" cy="303" r="3" /><circle cx="808" cy="443" r="3" />
    <Spark x={861} y={291} r={8} /><Spark x={768} y={311} r={4} />
  </>
);

const Website = () => (
  <>
    <g transform="translate(752 346) rotate(4)">
      <path d="M0 0H108V82H0Z" fill="#f1f1f1" /><path d="M0 16H108M7 8h1M14 8h1M21 8h1" />
      <path d="M10 28H58M10 38H50M10 48H54" /><path d="M10 60H40V71H10Z" fill={LEAF} /><path d="M70 28H98V70H70ZM70 60L82 46L98 64" />
      <path d="M2 83H108" stroke={LEAF} strokeWidth={3} />
    </g>
    <path d="M761 300L773 306L748 354L741 364L739 350ZM757 308L769 314M739 350L748 354M738 364L709 388Q728 396 748 396" />
    <path d="M462 338Q478 340 482 328Q494 346 517 354Q492 366 462 338ZM482 328Q484 348 517 354" />
    <circle cx="490" cy="291" r="6" /><circle cx="485" cy="316" r="3" />
    <Spark x={770} y={213} r={13} /><Spark x={876} y={408} r={8} />
  </>
);

const Balloon = () => (
  <>
    <path d="M785 296Q842 300 843 354Q838 384 800 416H770Q732 384 728 354Q730 300 785 296Z" fill="#f1f1f1" fillOpacity=".7" />
    <path d="M785 296Q748 312 754 366L776 416M785 296Q768 330 773 372L781 416M785 296Q802 330 798 372L789 416M785 296Q824 312 816 366L794 416" />
    <path d="M729 360Q742 378 755 366Q764 382 774 372Q786 386 798 372Q808 382 816 366Q832 376 842 360" />
    <path d="M774 416L776 428M796 416L794 428" /><path d="M772 428H798L796 440H774Z" fill={LEAF} />
    <path d="M756 220Q754 204 772 206Q774 178 798 186Q812 184 814 202Q836 198 833 214Q816 220 756 220Z" />
    <path d="M546 374Q520 380 500 374Q476 372 484 352Q492 340 508 346Q506 322 534 322" />
    <path d="M824 484Q820 470 838 472Q846 452 860 464Q874 460 876 474Q898 472 896 482Q870 490 824 484Z" />
    <circle cx="754" cy="281" r="3" /><Spark x={838} y={404} r={8} />
  </>
);

export const heroDrawings: ReactNode[] = [<Medal key="0" />, <Business key="1" />, <Website key="2" />, <Balloon key="3" />];
