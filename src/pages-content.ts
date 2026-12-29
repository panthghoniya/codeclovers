// Text on the Services, About, Contact and project pages.
import type { StaticImageData } from "next/image";
import codeclover from "@/assets/team/codeclover.webp";
import panth from "@/assets/team/panth.webp";
import vrajesh from "@/assets/team/vrajesh.webp";
import { content } from "@/content";

export const services = {
  title: ["What", "we do"],
  text: "From the first sketch to the server behind it. Take one service, or hand us the whole site.",
  // In the same order as the drawings in ServiceScenes.tsx.
  list: [
    { name: "Website development", text: "Fast, custom websites that lift your brand and work well on every device." },
    { name: "Shopify stores", text: "Clear product pages, a smooth checkout and a theme designed around your brand." },
    { name: "Front-end", text: "Interfaces that look sharp and are easy to use." },
    { name: "Speed and SEO", text: "Quicker pages and a cleaner structure, so more customers find you on search." },
    { name: "Back-end", text: "The part visitors never see: a solid structure your site can grow on." },
  ],
  stepsTitle: ["How", "we work"],
  steps: [
    { name: "Discover", text: "We look at where you stand, who you compete with and what the site has to do." },
    { name: "Design", text: "You see the look and the motion of your pages before we build them." },
    { name: "Build", text: "We turn the design into clean, fast code." },
    { name: "Launch", text: "We check speed and test on real screen sizes, then put your site live." },
  ],
  faqs: [
    ...content.faqs,
    { q: "Are your websites built for speed?", a: "Yes. Every website is built to load quickly and feel smooth to use. It is a core part of how we work." },
    { q: "How do we get started?", a: "Send us a message with your idea. We guide you through the next steps, from planning to launch." },
  ],
  closing: { title: ["Tell us what", "you need"], text: "We Will Suggest The Right Place To Start" },
};

type Partner = { name: string; role: string; photo?: StaticImageData; links: { label: string; href: string }[] };

export const about = {
  title: ["Clean code", "Smart design", "Real results"],
  text: "Code Clover is a small web studio. We build websites and Shopify stores for growing businesses.",
  statement: "We build web experiences that don't just sit online. They move businesses forward. No unnecessary fluff, no overcomplication. Just well-crafted websites, built to perform.",
  partnersTitle: ["Meet the", "partners"],
  partnersText: "We work where design meets logic, and keep things simple, fast and effective.",
  // To add a photo: put it in src/assets/team, import it above, and add "photo" to the partner.
  partners: [
    {
      name: "Code Clover", role: "Developer", photo: codeclover,
      links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/palak-dhalani-b58203345/" }, { label: "Email", href: "mailto:palakdhalani17@gmail.com" }],
    },
    {
      name: "Panth", role: "Developer", photo: panth,
      links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/panth-ghoniya-920757397/" }, { label: "Email", href: "mailto:ghoniyapanth5@gmail.com" }],
    },
    { name: "Vrajesh Khumarkhaniya", role: "Partner", photo: vrajesh, links: [] },
  ] as Partner[],
  sitesTitle: ["See what", "we built"],
  sitesButton: { label: "All Work", href: "/work" },
  closing: { title: ["Let's build", "yours next"], text: "Tell Us About Your Project Today" },
};

export const contact = {
  title: ["Get in", "touch"],
  text: "Have a project in mind, or just want to say hi? Send us a message.",
  whatsapp: "918460342303",
  phone: "+91 84603 42303",
  email: "foundrs.codeclover@gmail.com",
  interests: ["Website", "Shopify store", "Redesign", "Speed and SEO", "Something else"],
};

// Project pages: /project/1, /project/2 and so on. "name" must match a project in work-content.ts.
export const cases = [
  { id: "1", name: "Zolon Hardware", text: "Zolon Hardware is a premium hardware solutions provider. The site puts its high-quality range first, in a modern layout that is quick to browse.", tech: ["React", "GSAP", "Framer Motion"] },
  { id: "2", name: "Spirex Infoways", text: "Spirex Infoways provides IT services and solutions. We built a platform that highlights what they offer and the technical skill behind it.", tech: ["Next.js", "Tailwind CSS", "Node.js"] },
  { id: "3", name: "Shapet Induction", text: "Shapet is an industrial technology company that specialises in manufacturing solutions. We gave them a clean, professional site that shows their place in the industry.", tech: ["React", "Framer Motion", "GSAP"] },
];
