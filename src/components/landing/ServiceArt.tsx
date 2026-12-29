import { INK, LEAF, Sketch, Spark, Star } from "./art";
import { Box, CalendarScreen, DetailsScreen, Phone, T, UpdateScreen } from "./phone";

const shadow = { filter: "drop-shadow(0 14px 18px rgb(0 0 0 / .13))" };
const frame = { "aria-hidden": true, viewBox: "0 0 638 527", preserveAspectRatio: "xMidYMax meet", className: "h-full w-full overflow-visible" } as const;

const Bubble = ({ x, y, s, flip }: { x: number; y: number; s: number; flip?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(-6)`}>
    <path d="M-24 28Q-54 18-52-6Q-46-34 2-34Q52-32 54-2Q50 32-4 32Q-10 44-26 48Q-20 38-24 28Z" />
    <circle cx="-24" r="7" /><circle r="7" /><circle cx="24" r="7" />
  </g>
);

const Note = ({ x, y, small, title }: { x: number; y: number; small: string; title: string }) => (
  <g transform={`translate(${x} ${y}) rotate(-4)`} style={shadow}>
    <Box x={0} y={0} w={258} h={66} r={16} /><T x={18} y={25} s={10.5} c="#aaa">{small}</T><T x={18} y={45} s={15} w={600}>{title}</T>
    <g fill="none" stroke={INK}><rect x="208" y="22" width="32" height="24" rx="2" /><path d="M208 29h32M213 36h12M213 41h8" /><path d="M230 34h6v7h-6z" fill={LEAF} /></g>
  </g>
);

const Updates = () => (
  <svg {...frame}>
    <Phone x={95} y={103} scale={0.9} tilt="soft"><UpdateScreen /></Phone>
    <Note x={284} y={280} small="Today, 2:00pm" title="Homepage is ready" />
    <Note x={302} y={362} small="Today, 4:30pm" title="Comments added" />
    <Sketch><Bubble x={458} y={106} s={1} /><Bubble x={500} y={188} s={0.68} flip /><ellipse cx="56" cy="392" rx="10" ry="12" /><ellipse cx="86" cy="434" rx="4" ry="6" /></Sketch>
  </svg>
);

const LaunchDate = () => (
  <svg {...frame}>
    <Phone x={95} y={70} scale={0.9} tilt="soft"><CalendarScreen /></Phone>
    <g transform="translate(284 236) rotate(-4)" style={shadow}>
      <Box x={0} y={0} w={212} h={92} r={20} /><T x={106} y={42} s={24} w={600} a="middle">11:00 – 12:00</T>
      <circle cx="68" cy="66" r="5" fill="#7fe876" /><T x={80} y={70} s={12} w={600}>Launch hour</T>
    </g>
    <Sketch>
      <g fill="#e9e9e9"><path d="M508 330L550 390L558 385L518 326Z" /><Star x={494} y={312} r={38} /></g>
      <path d="M551 390L557 398" stroke={LEAF} strokeWidth={10} />
      <Spark x={562} y={306} r={15} /><Spark x={456} y={354} r={11} /><Spark x={470} y={390} r={9} /><Spark x={70} y={468} r={9} /><Spark x={40} y={190} r={20} />
    </Sketch>
  </svg>
);

const Calls = () => (
  <svg {...frame}>
    <Phone x={48} y={128} scale={0.92}><DetailsScreen /></Phone>
    <g transform="translate(396 200) matrix(.98 0 -.2 .98 0 0)" style={shadow}>
      <Box x={0} y={0} w={206} h={290} r={18} /><T x={103} y={30} s={9} a="middle">Select time</T><T x={103} y={70} s={25} w={600} a="middle">07:00</T>
      <Box x={90} y={80} w={26} h={14} r={7} f={INK} /><T x={103} y={90.500} s={8} a="middle" c="#fff">PM</T>
      <g fill="none" strokeWidth="5"><path d="M52 148A66 66 0 0 1 84 126" stroke="#fda488" /><path d="M168 200A66 66 0 0 1 138 246" stroke="#b9fdb1" /></g>
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i * Math.PI) / 6 - Math.PI / 2;
        return <T key={i} x={+(103 + 52 * Math.cos(a)).toFixed(1)} y={+(193 + 52 * Math.sin(a)).toFixed(1)} s={9} a="middle">{i || 12}</T>;
      })}
      <path d="M103 190L74 238" stroke={INK} /><circle cx="103" cy="190" r="3" fill={INK} /><circle cx="74" cy="238" r="14" fill={INK} /><T x={74} y={241} s={9} a="middle" c="#fff">7</T>
    </g>
    <Sketch>
      <path d="M380 104L430 98L436 148L382 154ZM434 112L468 108L470 146L436 148M392 128L402 140L424 112M444 120L460 137M460 119L445 138" />
      <Spark x={519} y={149} r={11} /><circle cx="56" cy="420" r="11" /><circle cx="96" cy="454" r="5" />
    </Sketch>
  </svg>
);

export const serviceArt = [
  { art: <Updates />, bg: "bg-mint" },
  { art: <LaunchDate />, bg: "bg-paper" },
  { art: <Calls />, bg: "bg-coral" },
];
