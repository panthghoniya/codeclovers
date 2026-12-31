// All text on the home page lives here. Edit this file to change the wording.

const whatsapp = "https://wa.me/918460342303?text=" + encodeURIComponent("Hi Code Clover, I'd like to start a project.");

export const content = {
  logo: ["Code", "Clover"],
  nav: { links: [
      { label: "Work", href: "/work" },
      { label: "Services", href: "/services" },
      { label: "About", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ], button: { label: "Let's Talk", href: whatsapp } },
  cta: { label: "Start a Project", href: whatsapp },

  hero: {
    line: "Build your",
    // One word per drawing, in this order: medal, briefcase, browser, balloon.
    words: ["Brand", "Business", "Website", "Dream"],
    text: "Code Clover designs and builds websites and Shopify stores that load fast, look sharp, and turn visitors into customers.",
  },

  intro: {
    title: "Based on",
    titleItalic: "The Art of Launching",
    text: "You see the plan, the design and the launch date before we write any code.",
  },

  servicesTitle: ["Design", "& Deliver"],
  services: [
    "Regular updates on your design and your build",
    "A clear launch date, agreed before we start",
    "Calls and reviews booked at times that suit you",
  ],

  banner: ["Build your", "success"],

  featuresTitle: ["Modern web", "design adapted", "to your business"],
  features: [
    { title: "Forget about uncertainty", text: "Know the scope and timeline before work begins" },
    { title: "Launch with confidence", text: "Every page is checked on mobile, tablet and desktop" },
    { title: "Get a competitive advantage", text: "Fast pages, built to be found on Google" },
  ],

  buildTitle: ["What we", "can build"],
  buildText: "Code Clover is a web studio in Gujarat. We work with manufacturers, exporters, shops and service businesses across India, from a first website to the software that runs the daily work.",
  // The names link to the pages in service-pages.ts.
  build: [
    { name: "Business websites", text: "Custom pages that open fast, explain what you do and bring enquiries by phone, WhatsApp or form.", href: "/services/custom-website-development" },
    { name: "Shopify stores", text: "An online store with clear product pages, UPI and card payment, and training so that you can run it yourself.", href: "/services/shopify-store-development" },
    { name: "Custom ERP software", text: "Stock, purchase, production, orders and payments in one system, built around your own process, one module at a time.", href: "/services/custom-erp-development" },
    { name: "Speed and SEO", text: "Technical fixes, better structure and helpful content, so that more of the right people find you on Google.", href: "/services/seo-services-for-small-business" },
  ],

  guidesTitle: ["Good to know", "before you start"],
  // Blog addresses, in the order they are shown on the home page.
  guides: ["website-development-cost-in-india", "shopify-website-development-cost-in-india", "submit-website-to-google-search", "shopify-or-custom-website", "erp-software-cost-in-india", "web-development-company-in-rajkot"],
  guidesButton: { label: "All Guides", href: "/blog" },

  reviewsTitle: ["What", "people say"],
  // Only real words from real clients, used with their permission. Add them like this:
  // { name: "Person, Company", text: "What they wrote to you." },
  // While the list is empty, the section shows "clientCards" below instead.
  reviews: [] as { name: string; text: string; href?: undefined }[],

  clientsTitle: ["Clients", "we build for"],
  clientCards: [
    { name: "Zolon Hardware", text: "Aluminium railing maker in Rajkot. The site leads with the product range, then shows how the railings are made and checked.", href: "/project/zolon-hardware" },
    { name: "Shapet Induction", text: "Maker of induction melting and casting machines, with buyers in many countries. The first screen puts trust first: what the company does, its years of experience and its own building.", href: "/project/shapet-induction" },
    { name: "Spirex Infoways", text: "IT services company. One clear message at the top, a short menu and two ways forward for the visitor.", href: "/project/spirex-infoways" },
  ],

  faqTitle: "FAQ",
  faqs: [
    { q: "What is your typical timeline?", a: "It depends on the project scope, but most websites take between 1 and 3 weeks. Shopify stores can be completed faster depending on complexity." },
    { q: "Do you work with startups?", a: "Absolutely. Whether you're starting from scratch or refining your idea, we build something that can grow with your business." },
    { q: "Will my website be mobile-friendly?", a: "Yes. Every website is designed to work on mobile, tablet and desktop." },
    { q: "Do you provide ongoing support?", a: "Yes. We offer post-launch support to help with updates, fixes and improvements." },
    { q: "Can you redesign my existing website?", a: "Definitely. We can review your current website or Shopify store and redesign it to improve its speed, look and ease of use." },
  ],

  closing: { title: ["Let's create", "something great"], text: "Tell Us About Your Project Today" },
  footer: {
    copyright: "© 2026 Code Clover",
    links: [
      { label: "Email", href: "mailto:info@codeclovers.in" },
      { label: "WhatsApp", href: whatsapp },
    ],
  },
};
