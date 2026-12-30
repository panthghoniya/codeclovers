// Text on the Services, About, Contact and project pages.
import type { StaticImageData } from "next/image";
import codeclover from "@/assets/team/codeclover.webp";
import panth from "@/assets/team/panth.webp";
import vrajesh from "@/assets/team/vrajesh.webp";
import { content } from "@/content";

export const services = {
  title: ["What", "we do"],
  text: "From the first sketch to the server behind it. Take one service, or hand us the whole site.",
  // "scene" is the drawing in ServiceScenes.tsx. "page" is the service's own page, written in service-pages.ts.
  list: [
    { name: "Website development", text: "Fast, custom websites that lift your brand and work well on every device.", scene: 0, page: "custom-website-development" },
    { name: "Shopify stores", text: "Clear product pages, a smooth checkout and a theme designed around your brand.", scene: 1, page: "shopify-store-development" },
    { name: "Custom ERP", text: "Stock, purchase, production, sales and reports in one system that follows your own process.", scene: 5, page: "custom-erp-development" },
    { name: "Front-end", text: "Interfaces that look sharp and are easy to use.", scene: 2 },
    { name: "Speed and SEO", text: "Quicker pages and a cleaner structure, so more customers find you on search.", scene: 3, page: "seo-services-for-small-business" },
    { name: "Back-end", text: "The part visitors never see: a solid structure your site can grow on.", scene: 4 },
  ] as { name: string; text: string; scene: number; page?: string }[],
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
      name: "Palak", role: "Developer", photo: codeclover,
      links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/palak-dhalani-b58203345/" }, { label: "Email", href: "mailto:palak@codeclovers.in" }],
    },
    {
      name: "Panth", role: "Developer", photo: panth,
      links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/panth-ghoniya-920757397/" }, { label: "Email", href: "mailto:panth@codeclovers.in" }],
    },
    { name: "Vrajesh Khumarkhaniya", role: "Partner", photo: vrajesh, links: [{ label: "Email", href: "mailto:vrajesh@codeclovers.in" }] },
  ] as Partner[],
  notes: {
    title: ["How we", "like to work"],
    items: [
      { name: "You talk to the people who build", text: "We are a small team, so your message does not pass through layers of managers. The person who answers your question is close to the design and the code. That keeps small changes small, and it means nobody has to explain your business twice." },
      { name: "The plan comes first", text: "Before we write any code you see the plan, the design and the launch date. We agree on which pages you need, what each page has to do and what you will send us. Most websites take between one and three weeks after that, depending on the scope." },
      { name: "Simple beats clever", text: "A visitor should know what you sell and what to do next within a few seconds. We use motion where it helps to explain something and leave it out where it only slows people down. The same goes for features: if your customers will not use it, we will tell you." },
      { name: "Fast on an ordinary phone", text: "Many of your customers will open your site on a phone, often on mobile data. We keep images light, load things only when they are needed and check every page on mobile, tablet and desktop before it goes live." },
      { name: "We are still here after launch", text: "A website needs care once real people use it. We offer support after launch for updates, fixes and improvements, so you know who to call when a price, a photo or a whole page has to change." },
    ],
  },
  sitesTitle: ["See what", "we built"],
  sitesButton: { label: "All Work", href: "/work" },
  closing: { title: ["Let's build", "yours next"], text: "Tell Us About Your Project Today" },
};

export const contact = {
  title: ["Get in", "touch"],
  text: "Have a project in mind, or just want to say hi? Send us a message.",
  whatsapp: "918460342303",
  phone: "+91 84603 42303",
  email: "info@codeclovers.in",
  // The list of addresses on the Contact page. "photo" is optional; without it an @ sign is shown.
  inboxesTitle: ["Write to", "us directly"],
  inboxesText: "Pick the address that fits. Not sure which one? Use info@codeclovers.in.",
  inboxes: [
    { name: "General", text: "Questions, support and anything else", email: "info@codeclovers.in" },
    { name: "Sales", text: "New projects, plans and prices", email: "sales@codeclovers.in" },
    { name: "Palak", text: "Developer", email: "palak@codeclovers.in", photo: codeclover },
    { name: "Panth", text: "Developer", email: "panth@codeclovers.in", photo: panth },
    { name: "Vrajesh", text: "Partner", email: "vrajesh@codeclovers.in", photo: vrajesh },
  ] as { name: string; text: string; email: string; photo?: StaticImageData }[],
  notes: {
    title: ["What happens", "next"],
    items: [
      { name: "What to put in your message", text: "Tell us what you sell, who buys it and what you want the website to do. It may be to take orders, bring enquiries or simply show your work. If you already have a site, send the link and say what bothers you about it. Links to two or three websites you like also help." },
      { name: "Our first conversation", text: "We read your message and ask about anything that is missing. Calls are booked at a time that suits you. You do not need a finished brief or any technical words. Plain answers about your business are more useful to us than a long document." },
      { name: "Your plan", text: "Next you get a clear picture of the work: the pages, the features and a launch date. Most websites take between one and three weeks, and a simple Shopify store can be quicker. Nothing gets built until you have seen the plan and the design." },
      { name: "Choosing between WhatsApp and email", text: "WhatsApp works best for a quick question or for sending photos from your phone. Email is better when you want to attach documents or keep a longer record. The form above can open either one with your answers already filled in, so you can read the message before you send it." },
    ],
  },
  interests: ["Website", "Shopify store", "Custom ERP", "Redesign", "Speed and SEO", "Something else"],
};

// Project pages: /project/1, /project/2 and so on. "name" must match a project in work-content.ts.
export const cases = [
  { id: "1", name: "Zolon Hardware", text: "Zolon Hardware is a premium hardware solutions provider. The site puts its high-quality range first, in a modern layout that is quick to browse.", tech: ["React", "GSAP", "Framer Motion"],
    notes: {
      title: ["Inside", "the site"],
      items: [
        { name: "The business", text: "Zolon makes aluminium railing systems in Rajkot, Gujarat. The range covers frameless glass railings, aluminium profiles, and the brackets and fittings that complete a handrail. Buyers include architects and builders who compare materials and finishes closely before they ask for a price." },
        { name: "How the site is arranged", text: "The home page works like a guided tour. It opens with what Zolon makes, moves on to the product collection, then shows how the railings are manufactured and checked. A visitor who scrolls from top to bottom gets the full story without opening a menu, and the menu is there for anyone who wants to jump straight to products or quality." },
        { name: "Answers before the call", text: "Railing buyers ask the same things: which grade of aluminium, whether installation is included, if a custom design is possible and how long the warranty lasts. The site answers these in its own question section, so the first phone call can be about the project itself." },
        { name: "The next step is always close", text: "The button to get a quote stays in the main menu, and the page ends with a contact section. There is also a brochure to download for people who need to show the range to a client or a partner first." },
        { name: "Motion with a purpose", text: "We built the site with React and used GSAP and Framer Motion for movement. Sections come in as you scroll, which gives large product photos room and keeps attention on one idea at a time." },
      ],
    },
  },
  { id: "2", name: "Spirex Infoways", text: "Spirex Infoways provides IT services and solutions. We built a platform that highlights what they offer and the technical skill behind it.", tech: ["Next.js", "Tailwind CSS", "Node.js"],
    notes: {
      title: ["Inside", "the site"],
      items: [
        { name: "The business", text: "Spirex Infoways is an IT services company that builds websites for business owners. This site presents that service. Its readers are busy people who want to know quickly what they will get, what it costs and whether they can trust the team." },
        { name: "One message at the top", text: "The first screen says who the service is for in a single line: professional websites for serious business owners. Below it sit three short promises about speed, quality and payment, so the main reasons to stay are visible before anyone scrolls." },
        { name: "Two ways forward", text: "Some visitors are ready to talk and others want proof first. The page offers both groups a button side by side, one for a free consultation and one that leads to finished work. Nobody has to hunt for the right place to click." },
        { name: "A short menu", text: "The menu follows the questions a buyer asks, in order: why us, what is included, what it costs and what you have made before. Pricing has its own place in the menu, which saves both sides a round of messages." },
        { name: "A look of its own", text: "Many IT companies use the same dark blue template. This design uses a light grid, thick outlines, solid shadows and hand-drawn marks, so it feels like a sketch on paper. It is built with Next.js and Tailwind CSS, with Node.js behind it." },
      ],
    },
  },
  { id: "3", name: "Shapet Induction", text: "Shapet is an industrial technology company that specialises in manufacturing solutions. We gave them a clean, professional site that shows their place in the industry.", tech: ["React", "Framer Motion", "GSAP"],
    notes: {
      title: ["Inside", "the site"],
      items: [
        { name: "The business", text: "Shapet makes induction melting and casting machines for metal industries. Its customers include jewellers and manufacturers in many countries. They are buying heavy equipment, so they want to know who is behind it before they talk about a machine." },
        { name: "Trust on the first screen", text: "The opening screen puts the essentials together: what Shapet does, how many years of experience it has and a photo of its own building. For a buyer in another country, seeing a real factory answers a question that text alone cannot." },
        { name: "Products without the maze", text: "A maker of industrial machines has a lot to list. The products sit in one menu, and a clear button on the first screen leads to the full range. News and a gallery have their own places, so they do not get in the way of someone looking for a machine." },
        { name: "Ready for visitors abroad", text: "The header has a language button and a search button. A help button stays in the corner of the page, so a visitor can ask a question from wherever they are reading." },
        { name: "Calm design, strong colour", text: "Dark backgrounds and large rounded panels keep the page quiet, and the red from the Shapet logo marks the things to notice, such as the contact button. The site is built with React, with Framer Motion and GSAP for the movement." },
      ],
    },
  },
];
