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

  reviewsTitle: ["What", "people say"],
  // PLACEHOLDERS: replace with real reviews from real clients before going live.
  reviews: [
    { name: "Client name", text: "Your first client review goes here. Two or three lines work best." },
    { name: "Client name", text: "Your second client review goes here. This card is wider, so use your longest one: what you built for them, and what changed for their business." },
    { name: "Client name", text: "Your third client review goes here. Two or three lines work best." },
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
      { label: "Email", href: "mailto:foundrs.codeclover@gmail.com" },
      { label: "WhatsApp", href: whatsapp },
    ],
  },
};
