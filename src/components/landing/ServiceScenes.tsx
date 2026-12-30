// One line drawing per service, each in a 420 x 340 box.
import { CORAL, Hand, LEAF, MINT, Sketch, Spark } from "./art";

const Website = () => (
  <Sketch>
    <g fill="#fff"><rect x="30" y="40" width="290" height="200" rx="12" /></g>
    <path d="M30 68H320M46 54h1M58 54h1M70 54h1M92 54H200" />
    <path d="M52 96H168M52 116H150M52 136H160" /><rect x="52" y="156" width="74" height="24" rx="12" fill={LEAF} />
    <rect x="196" y="92" width="100" height="92" rx="8" fill={MINT} /><path d="M196 164L226 132L250 156L268 140L296 168" /><circle cx="272" cy="114" r="9" fill="#fff" />
    <path d="M52 206H120M140 206H208M228 206H296" />
    <g transform="rotate(5 330 210)"><rect x="282" y="122" width="96" height="180" rx="16" fill="#fff" /><path d="M318 134H342" /><rect x="294" y="148" width="72" height="54" rx="6" fill={CORAL} /><path d="M294 218H366M294 232H350" /><rect x="294" y="252" width="72" height="22" rx="11" fill={LEAF} /></g>
    <Spark x={352} y={62} r={14} /><Spark x={382} y={90} r={8} /><Spark x={60} y={282} r={10} />
  </Sketch>
);

const Store = () => (
  <Sketch>
    <path d="M118 112H290L308 296Q308 304 300 304H108Q100 304 100 296Z" fill="#fff" />
    <path d="M118 112H290L294 152H114Z" fill={LEAF} />
    <path d="M160 136V92Q162 50 204 50Q246 50 248 92V136" /><circle cx="160" cy="138" r="4" fill="#fff" /><circle cx="248" cy="138" r="4" fill="#fff" />
    <path d="M168 214Q204 252 240 214" /><path d="M178 188v6M230 188v6" />
    <g transform="rotate(14 330 130)"><path d="M300 104L330 82L362 104V172H300Z" fill="#fff" /><circle cx="331" cy="104" r="5" /><path d="M314 130H348M314 144H340" /><path d="M331 99Q320 60 262 70" /></g>
    <g transform="rotate(-8 70 220)"><rect x="24" y="186" width="96" height="66" rx="8" fill={CORAL} /><path d="M24 206H120M36 234H66" /></g>
    <Spark x={78} y={104} r={13} /><Spark x={344} y={244} r={11} /><Spark x={366} y={270} r={7} />
  </Sketch>
);

const FrontEnd = () => (
  <Sketch>
    <rect x="46" y="44" width="300" height="230" rx="4" fill="#fff" />
    {[[46, 44], [346, 44], [46, 274], [346, 274]].map(([x, y]) => <rect key={`${x}${y}`} x={x - 6} y={y - 6} width="12" height="12" fill={LEAF} />)}
    <circle cx="124" cy="122" r="44" fill={CORAL} /><path d="M196 164L238 82L280 164Z" fill={MINT} /><rect x="80" y="192" width="86" height="52" rx="26" />
    <path d="M196 200H316M196 218H290M196 236H304" />
    <path d="M196 164C220 200 260 40 312 96" strokeDasharray="4 6" /><circle cx="312" cy="96" r="5" fill="#fff" />
    <g transform="translate(286 206) scale(1.15)"><Hand /></g>
    <Spark x={376} y={70} r={13} /><Spark x={24} y={300} r={9} />
  </Sketch>
);

const Speed = () => (
  <Sketch>
    <path d="M84 232A126 126 0 1 1 336 232Z" fill="#fff" />
    <path d="M108 232A102 102 0 0 1 159 144L176 173A68 68 0 0 0 142 232Z" fill={CORAL} /><path d="M159 144A102 102 0 0 1 261 144L244 173A68 68 0 0 0 176 173Z" fill="#e9e9e9" /><path d="M261 144A102 102 0 0 1 312 232H278A68 68 0 0 0 244 173Z" fill={LEAF} />
    <path d="M210 226L286 178" strokeWidth={3} /><circle cx="210" cy="228" r="11" fill="#fff" />
    <rect x="70" y="256" width="280" height="46" rx="23" fill="#fff" /><circle cx="98" cy="277" r="8" /><path d="M104 283l8 8M130 279H262" /><rect x="292" y="265" width="46" height="28" rx="14" fill={MINT} /><path d="M308 279h14M317 274l5 5-5 5" />
    <path d="M40 156H76M28 182H66M44 208H70" /><Spark x={344} y={92} r={14} /><Spark x={370} y={122} r={8} />
  </Sketch>
);

const BackEnd = () => (
  <Sketch>
    {[52, 122, 192].map((y, i) => (
      <g key={y}><rect x="50" y={y} width="180" height="56" rx="10" fill="#fff" /><circle cx="74" cy={y + 28} r="6" fill={[LEAF, LEAF, CORAL][i]} /><circle cx="94" cy={y + 28} r="6" /><path d={`M126 ${y + 20}H210M126 ${y + 36}H210`} /></g>
    ))}
    <path d="M230 80H290Q310 80 310 100V128M230 220H266M140 248V286H250" />
    <path d="M266 150V262Q266 282 318 282Q370 282 370 262V150" fill="#fff" /><path d="M266 188Q266 208 318 208Q370 208 370 188M266 226Q266 246 318 246Q370 246 370 226" /><ellipse cx="318" cy="150" rx="52" ry="20" fill={MINT} />
    <circle cx="256" cy="286" r="6" fill={LEAF} /><Spark x={352} y={74} r={14} /><Spark x={30} y={278} r={10} />
  </Sketch>
);

const Erp = () => (
  <Sketch>
    <path d="M210 170V84M210 170L88 108M210 170L332 108M210 170L88 246M210 170L332 246M210 170V268" strokeDasharray="5 6" />
    <rect x="150" y="122" width="120" height="96" rx="14" fill="#fff" /><path d="M150 146H270M166 134h1M178 134h1" />
    <path d="M168 200V182M188 200V166M208 200V176M228 200V158M248 200V170" strokeWidth={9} stroke={LEAF} /><path d="M162 204H258" />
    <g transform="translate(176 22)"><path d="M0 18L34 2L68 18V56L34 72L0 56Z" fill={CORAL} /><path d="M0 18L34 34L68 18M34 34V72M17 10L51 26" /></g>
    <g transform="translate(36 72)"><path d="M0 64V26L24 40V26L48 40V26L72 40V64Z" fill={MINT} /><path d="M8 26V4H20V32M14 52h8M32 52h8M50 52h8" /></g>
    <g transform="translate(300 74)"><rect width="64" height="68" rx="8" fill="#fff" /><path d="M12 18H52M12 32H52M12 46H34" /><circle cx="50" cy="54" r="13" fill={LEAF} /><path d="M44 54l4 5 8-9" /></g>
    <g transform="translate(36 222)"><path d="M0 8H48V46H0ZM48 20H64L76 32V46H48Z" fill="#fff" /><circle cx="18" cy="48" r="8" fill={CORAL} /><circle cx="60" cy="48" r="8" fill={CORAL} /></g>
    <g transform="translate(300 222)"><rect y="4" width="72" height="48" rx="8" fill={MINT} /><path d="M0 18H72" /><circle cx="52" cy="36" r="7" fill="#fff" /><path d="M10 36H32" /></g>
    <g transform="translate(180 260)"><circle cx="30" cy="16" r="14" fill="#fff" /><path d="M2 58Q4 34 30 34Q56 34 58 58Z" fill={LEAF} /></g>
    <Spark x={284} y={42} r={12} /><Spark x={124} y={40} r={8} /><Spark x={270} y={300} r={10} />
  </Sketch>
);

export const serviceScenes = [
  { art: <Website />, panel: "bg-mint" },
  { art: <Store />, panel: "bg-coral" },
  { art: <FrontEnd />, panel: "bg-leaf" },
  { art: <Speed />, panel: "bg-white" },
  { art: <BackEnd />, panel: "bg-mint" },
  { art: <Erp />, panel: "bg-white" },
];
