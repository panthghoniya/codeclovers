// The blog. Longer guides about cost and choosing are in src/posts; the shorter ones are below. To add one, copy a block and change the text.
// The first post is shown large at the top of the blog page.
// "scene" picks the drawing: 0 website, 1 store, 2 design, 3 speed, 4 server, 5 ERP.

import { choosingPosts } from "@/posts/choosing";
import { erpPosts } from "@/posts/erp";
import { costPosts } from "@/posts/costs";

export type Post = {
  slug: string; // the address: /blog/your-slug
  topic: string;
  title: string;
  summary: string;
  scene: number;
  date: string; // the day it was published
  seoTitle: string; // shown on Google, up to about 60 characters
  seoText: string; // shown on Google, up to about 155 characters
  more: { text: string; link: string; href: string }; // closing line with a link to one of our pages
  answer?: string; // the short answer, shown in a box at the top. AI tools and Google often quote it
  checked?: string; // the day the prices were checked
  // In "text", "after" and "answer" you can write links as [words](/address).
  sections: { heading: string; text: string[]; table?: { head: string[]; rows: string[][] }; list?: string[]; after?: string[] }[];
  faqs?: { q: string; a: string }[];
  sources?: { label: string; href: string }[];
};

export const blog = {
  title: ["Before", "you build"],
  text: "Short, practical guides for business owners who are planning a website or an online store.",
  notes: {
    title: ["Where to", "start"],
    items: [
      { name: "If you have no website yet", text: "Begin with the guide on websites for small businesses, then see what a website costs in India. After that, read the guide on what to have ready. It explains the content, photos and logins that every project needs, and why one clear goal saves more time than a long list of features. If you want to sell online, read about Shopify and custom websites to decide which kind of site fits the way you sell." },
      { name: "If your website is not doing its job", text: "Start with speed. A slow page loses people before they read a word, and the usual cause is heavy images, which are simple to fix. If you run a store, the guide on product pages gives you a list to check against your own best seller." },
      { name: "If you have just launched", text: "The first weeks after launch are when small problems show up. Our launch guide covers testing your form, telling Google about your site, keeping facts up to date and protecting your logins." },
      { name: "Who writes these guides", text: "They come from us, the team at Code Clover. We build websites and Shopify stores, and these are the things we explain to clients most often. Each guide takes a few minutes to read and uses plain words. If something is unclear, or you want us to cover a question of your own, send us a message." },
    ],
  },
  closing: { title: ["Have a", "question?"], text: "Ask Us About Your Own Website" },
};

const shortGuides: Post[] = [
  {
    slug: "what-to-have-ready-before-a-website-project",
    topic: "Planning",
    title: "What to have ready before your website project starts",
    summary: "Most delays come from missing content, not from code. Collect these things first and the build goes much faster.",
    scene: 0,
    date: "2026-12-29",
    seoTitle: "Website Project Checklist: What to Prepare | Code Clover",
    seoText: "A simple checklist for your website project: one clear goal, content, photos, domain access and one person to decide. Avoid delays before you start.",
    more: { text: "When your list is ready,", link: "send it to us on the contact page", href: "/contact" },
    sections: [
      { heading: "Decide the one job", text: [
        "A website can do many things, but one of them matters most. For an exporter it may be a request for a quote. For a clinic it is a booking. For a store it is a sale.",
        "Write that job down in one sentence. Every page can then be checked against it: does this help the visitor get there, or is it in the way?",
      ] },
      { heading: "Collect your content", text: ["Design is easier and better with real words and real photos. You don't need polished text. Rough notes are enough, as long as they are true and complete."], list: [
        "Your logo, in the largest size you have",
        "Photos of your products, your place of work and your team",
        "A list of products or services, with a line about each",
        "Your phone number, address, email and working hours",
        "Certificates or client names you have permission to show",
      ] },
      { heading: "Find three sites you like", text: [
        "They don't have to be from your industry. For each one, note what you like: the colours, the way products are shown, how quickly you found the phone number.",
        "Add one site you dislike as well. It often tells a designer more than the other three.",
      ] },
      { heading: "Know who owns your domain", text: [
        "If you already have a domain, find out where it was bought and who has the login. Many businesses discover on launch day that an old supplier or a former employee holds it.",
        "The domain should be registered in your name, with an email address you control.",
      ] },
      { heading: "Choose one person to decide", text: ["Feedback from five people can point in five directions. Let everyone comment, then have one person send the final list. This saves more time than any tool."] },
    ],
  },
  {
    slug: "shopify-or-custom-website",
    topic: "Shopify",
    title: "Shopify or a custom website: which one do you need?",
    summary: "The answer depends on what you sell and how people buy it. Here is a simple way to decide.",
    scene: 1,
    date: "2026-12-29",
    seoTitle: "Shopify or Custom Website: How to Choose | Code Clover",
    seoText: "Should you use Shopify or build a custom website? Compare how people buy from you, the features you need and the running cost, then decide.",
    more: { text: "We build both. See", link: "our website and Shopify services", href: "/services" },
    sections: [
      { heading: "Start with how people buy", text: [
        "If customers pick a product, pay and wait for delivery, you need a store. If they ask for a price, a sample or a meeting first, you need a website that brings you inquiries.",
        "That one difference settles the question for most businesses.",
      ] },
      { heading: "When Shopify fits", text: ["Shopify gives you the parts every store needs, ready to use. You pay a monthly fee, and in return you don't have to build or maintain them."], list: [
        "You sell products at fixed prices",
        "You want to add products and change prices yourself",
        "You need stock, orders, discounts and payments in one place",
        "You want to start selling soon",
      ] },
      { heading: "When a custom site fits", text: ["A custom website has no fixed structure, so it can follow the way your business works."], list: [
        "You sell to other businesses and prices depend on the order",
        "You offer a service, not a product in a box",
        "Your brand needs a look or motion that a theme can't give",
        "You need a feature that a store platform does not offer",
      ] },
      { heading: "Compare the running cost", text: [
        "A store platform has a monthly fee, and some apps add their own. A custom site usually costs more to build and less to run, but changes may need a developer.",
        "Ask for both numbers, the price to build and the price per year, before you choose.",
      ] },
      { heading: "You can change later", text: ["Many businesses begin with a simple site and add a store when orders grow. Keep your product names, photos and descriptions in one organised folder and the move will be much easier."] },
    ],
  },
  {
    slug: "why-your-website-feels-slow",
    topic: "Speed",
    title: "Why your website feels slow, and what to fix first",
    summary: "You don't need to be technical to find the cause. Start with the images.",
    scene: 3,
    date: "2026-12-29",
    seoTitle: "Why Is My Website Slow? What to Fix First | Code Clover",
    seoText: "Find out why your website feels slow. Test it like a customer, fix heavy images first, remove unused scripts and keep the page still while it loads.",
    more: { text: "Want someone to do it for you? See", link: "our speed and SEO service", href: "/services" },
    sections: [
      { heading: "Test it like a customer", text: [
        "Open your site on a phone, on mobile data, in a private window. Your own computer has saved parts of the site already, so it always looks faster to you than to a new visitor.",
        "Then run the address through PageSpeed Insights, a free tool from Google. It lists the problems it finds, with the largest first.",
      ] },
      { heading: "Fix the images first", text: ["A photo straight from a phone can be many times larger than the page needs. Images are a common cause of slow pages, and one of the easiest to fix."], list: [
        "Resize photos to the size they are shown at",
        "Save them as WebP or AVIF instead of PNG",
        "Load images lower on the page only when the visitor gets near them",
      ] },
      { heading: "Remove what you don't use", text: ["Chat boxes, sliders, pop-ups and old tracking codes all load on every visit. Make a list of them and ask of each one: did it bring us a customer this year? If nobody knows, take it out and see if anyone notices."] },
      { heading: "Keep the page still", text: ["Speed is also about how a page behaves while it loads. If a button jumps just as someone taps it, the site feels broken. Giving every image a fixed space on the page prevents this."] },
      { heading: "Check again after changes", text: ["Sites get slower over time, one photo and one plugin at a time. Repeat the phone test every few months, and after every large update."] },
    ],
  },
  {
    slug: "what-a-good-product-page-needs",
    topic: "Design",
    title: "What a good product page needs",
    summary: "A buyer can't touch the product. The page has to answer the questions they would ask in a shop.",
    scene: 2,
    date: "2026-12-29",
    seoTitle: "What a Good Product Page Needs | Code Clover",
    seoText: "What to put on a product page: clear photos, price and options together, useful facts, delivery and return answers, and honest customer reviews.",
    more: { text: "To see product pages in use, open", link: "the stores in our work", href: "/work" },
    sections: [
      { heading: "Show it properly", text: ["Photos do most of the selling. Show the whole product, a close view of the material, and one picture that makes the size clear, such as the product in a hand or being worn. Use the same background and light across your range."] },
      { heading: "Put the basics together", text: ["Name, price, options and the buy button should be visible together, without hunting. On a phone this takes planning, because the photo wants all the space."] },
      { heading: "Describe it, then list it", text: ["Begin with two or three sentences about who the product is for and what it is like to use. Follow with the facts in a list."], list: ["Size and weight", "Material or ingredients", "What is in the box", "Care or storage instructions"] },
      { heading: "Answer the worries", text: ["When will it arrive? What does delivery cost? Can I return it? If the answers are only on a policy page, some buyers will leave to look for them and not come back. Put a short version next to the button."] },
      { heading: "Use real reviews", text: ["Reviews help because they come from someone who isn't selling. Show the honest ones, including those that are not perfect. If you have none yet, leave the space out until you do."] },
    ],
  },
  {
    slug: "what-to-do-after-your-website-goes-live",
    topic: "After launch",
    title: "What to do after your website goes live",
    summary: "Launch day is the start. These small habits keep a site useful, safe and easy to find.",
    scene: 4,
    date: "2026-12-29",
    seoTitle: "What to Do After Your Website Goes Live | Code Clover",
    seoText: "Your website is live. Test your contact form, add it to Google Search Console, keep the facts current, protect your logins and improve it step by step.",
    more: { text: "Need help after launch? Read", link: "how we work and support clients", href: "/services" },
    sections: [
      { heading: "Test every way to reach you", text: ["On the first day, send yourself a message through the contact form, tap the phone number on a mobile and place a test order if you have a store. Repeat this once a month. A broken form gives no warning. It just goes quiet."] },
      { heading: "Tell Google you exist", text: ["Add your site to Google Search Console, which is free. It shows the searches that lead people to you and warns you about pages with problems. If you serve a local area, set up a Google Business Profile as well."] },
      { heading: "Keep the facts current", text: ["Old prices, last year's offer and a phone number that no longer works cost you trust. Choose a day each month to read your own site from top to bottom."] },
      { heading: "Protect the logins", text: ["Your website has several keys. Keep a list of them somewhere safe, and turn on two-step login wherever it is offered."], list: ["Domain account", "Hosting account", "Store or website admin", "Business email"] },
      { heading: "Improve one thing at a time", text: ["After a few weeks you will know which pages people visit and what they ask you about. Pick the most common question and answer it on the site. Then pick the next one."] },
    ],
  },
];

export const posts: Post[] = [...costPosts, ...erpPosts, ...choosingPosts, ...shortGuides];

/** All the words a reader sees in the article. */
export const wordCount = (post: Post) =>
  [
    post.summary, post.answer ?? "",
    ...post.sections.flatMap((s) => [s.heading, ...s.text, ...(s.table ? [...s.table.head, ...s.table.rows.flat()] : []), ...(s.list ?? []), ...(s.after ?? [])]),
    ...(post.faqs ?? []).flatMap((f) => [f.q, f.a]),
  ].join(" ").replace(/\]\([^)]*\)/g, "]").split(/\s+/).filter(Boolean).length;

export const readingTime = (post: Post) => `${Math.max(1, Math.round(wordCount(post) / 200))} min read`;

export const anchor = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
