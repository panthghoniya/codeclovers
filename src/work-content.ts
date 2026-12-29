// All text, links and screenshots on the Work page live here.
import balaji from "@/assets/work/balaji.webp";
import dhruval from "@/assets/work/dhruval.webp";
import lapatola from "@/assets/work/lapatola.webp";
import mahadev from "@/assets/work/mahadev.webp";
import menorita from "@/assets/work/menorita.webp";
import shapet from "@/assets/work/shapet.webp";
import shwasti from "@/assets/work/shwasti.webp";
import spirex from "@/assets/work/spirex.webp";
import vraj from "@/assets/work/vraj.webp";
import zolon from "@/assets/work/zolon.webp";

export const filters = ["All", "Stores", "Export", "Industry", "Services"] as const;
export type Filter = (typeof filters)[number];

// "panel" is the card's background colour.
export const projects = [
  { name: "Lapatola", type: "Stores", text: "Patola saree store", url: "https://lapatola.com/", image: lapatola, panel: "bg-mint" },
  { name: "Shapet Induction", type: "Industry", text: "Induction technology for metal industries", url: "https://shapetinduction.com/", image: shapet, panel: "bg-white" },
  { name: "Mahadev Agro", type: "Export", text: "Sesame seed exporter", url: "https://mehadavegroprodcut.vercel.app/", image: mahadev, panel: "bg-white" },
  { name: "Menorita", type: "Stores", text: "Skincare store on Shopify", url: "https://menorita-2.myshopify.com/", image: menorita, panel: "bg-coral" },
  { name: "Vraj Overseas", type: "Export", text: "Agricultural import and export", url: "https://vraj-overseas.vercel.app/", image: vraj, panel: "bg-leaf" },
  { name: "Zolon Hardware", type: "Industry", text: "Aluminium railing maker", url: "https://zolon-hardware.vercel.app/", image: zolon, panel: "bg-white" },
  { name: "Shwasti Holistic", type: "Services", text: "Natural healing and wellness", url: "https://www.shwastiholistic.com/", image: shwasti, panel: "bg-white" },
  { name: "Balaji Wire", type: "Industry", text: "Industrial wire and cable", url: "https://balaji-wire.vercel.app/", image: balaji, panel: "bg-mint" },
  { name: "Dhruval Exim", type: "Export", text: "Textile manufacturer and exporter", url: "https://dhruvalexim.com/", image: dhruval, panel: "bg-coral" },
  { name: "Spirex Infoways", type: "Services", text: "IT services company", url: "https://service.spirexinfoways.com/", image: spirex, panel: "bg-white" },
];

export const work = {
  title: ["Ten websites", "Ten businesses"],
  text: "Saree stores, seed exporters, cable makers and healers. Open any site to see how it works.",
  // The five windows in the opening fan, left to right. The middle one sits in front.
  fan: ["Zolon Hardware", "Menorita", "Lapatola", "Vraj Overseas", "Shwasti Holistic"],
  processTitle: ["How each one", "gets built"],
  process: [
    { title: "Discover", text: "We learn your brand, your goals and who you sell to." },
    { title: "Design", text: "You see how every page looks before it is built." },
    { title: "Build", text: "Clean, fast code, tested on phones and computers." },
    { title: "Launch", text: "Final changes, then your site goes live with our support." },
  ],
  closing: { title: ["Yours could", "be next"], text: "Tell Us What You Want To Build" },
};
