// The blog. Longer guides about cost and choosing are in src/posts; the shorter ones are below. To add one, copy a block and change the text.
// The first post is shown large at the top of the blog page.
// "scene" picks the drawing: 0 website, 1 store, 2 design, 3 speed, 4 server, 5 ERP.

import { choosingPosts } from "@/posts/choosing";
import { erpPosts } from "@/posts/erp";
import { costPosts } from "@/posts/costs";
import { googlePosts } from "@/posts/google";

export type Post = {
  slug: string; // the address: /blog/your-slug
  topic: string;
  title: string;
  summary: string;
  scene: number;
  date: string; // the day it was published
  updated?: string; // the day the text last changed in a way that matters to readers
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
    date: "2026-12-29", updated: "2026-12-31",
    seoTitle: "Website Requirements Checklist: What to Have Ready",
    seoText: "A simple checklist for your website project: one clear goal, content, photos, domain access and one person to decide. Avoid delays before you start.",
    more: { text: "When your list is ready,", link: "send it to us on the contact page", href: "/contact" },
    answer: "Before a website project starts, have six things ready: one clear goal, your page list, your text and photos, the login for your domain, two or three sites you like, and one person who approves the work. With these in hand, your developer can give you a firm price and date.",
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
      { heading: "Website requirements checklist", text: ["Copy this table into a message or a sheet and fill in the last column. If a row stays empty, tell your developer now, so that it can be planned."], table: { head: ["What you need", "Why it matters", "Who usually has it"], rows: [["One main goal", "Every page is checked against it", "The owner"], ["List of pages", "It sets the size and the price", "Owner and developer together"], ["Logo in a large size", "A small one looks blurred", "Whoever designed it"], ["Product or service details", "This is most of your text", "Sales team"], ["Photos", "They show that your business is real", "Your phone is enough to start"], ["Domain login", "The site cannot go live without it", "The person who bought the domain"], ["Business email address", "Enquiries should reach the right inbox", "The owner"], ["Payment account, for a store", "Approval can take some days", "Accounts"]] } },
      { heading: "Which pages to plan", text: ["Most small business sites need five to eight pages at the start: home, about, one page for each main service or product group, some proof of your work, and contact.", "Give each important service its own page. One page about everything is hard for a customer to use and hard for Google to match with a search. Our guide on [websites for small businesses](/blog/website-for-small-business) explains what goes on each one."] },
      { heading: "What to agree before work begins", text: ["Ask for these points in writing. They prevent most arguments later."], list: ["Which pages and features are included, and how many rounds of changes", "What you send, and by which date", "What is paid when", "Who owns the design, the code, the domain and the logins at the end", "What support after launch covers and what it costs"], after: ["To see what drives the price up or down, read [website development cost in India](/blog/website-development-cost-in-india)."] },
    ],
    faqs: [
      { q: "What if I don't have good photos?", a: "Start with clear phone photos taken in daylight against a plain background. Real photos of your own work are better than stock pictures, and you can replace them later." },
      { q: "Do I need to write the text myself?", a: "You need to supply the facts. Rough notes or voice messages are fine, and your developer or a writer can turn them into pages. Always read the final text, because only you know if it is correct." },
      { q: "How long does a website take once everything is ready?", a: "It depends on the size. Most of the websites we build take between one and three weeks. Waiting for content is the usual reason for a longer project." },
    ],
  },
  {
    slug: "shopify-or-custom-website",
    topic: "Shopify",
    title: "Shopify, WordPress or a custom website: which one do you need?",
    summary: "The answer depends on what you sell and how people buy it. Here is a simple way to decide.",
    scene: 1,
    date: "2026-12-29", updated: "2026-12-31",
    seoTitle: "Shopify vs WordPress vs Custom Website: How to Choose",
    seoText: "Shopify, WordPress or a custom website? Compare the cost, the upkeep and how your customers buy, with examples, and pick the right one.",
    more: { text: "We build both. See", link: "our website and Shopify services", href: "/services" },
    answer: "Choose Shopify if customers pick a product at a fixed price, pay and wait for delivery. Choose a custom website if they ask for a quote, a sample or a meeting first, or if you need something a store platform does not offer. WordPress sits in between: flexible and cheap to begin with, but you look after the updates.",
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
      { heading: "Shopify vs WordPress vs a custom website", text: ["WordPress is the third choice people ask us about. It is free software that runs on hosting you pay for, and a plugin called WooCommerce adds a store to it. Here is how the three compare."], table: { head: ["", "Shopify", "WordPress", "Custom website"], rows: [["Best for", "Online stores", "Blogs, content sites and small stores", "Service, B2B and brand websites"], ["Monthly cost", "A plan fee, and some apps", "Hosting, and paid plugins if you use them", "Hosting"], ["Who does updates", "Shopify", "You or your developer", "Your developer"], ["Security", "Mostly handled for you", "Depends on updates and plugins", "Depends on how it is built"], ["Freedom of design", "Good, inside a theme", "Good, inside a theme", "No fixed limit"], ["Changing text and prices", "Easy", "Easy", "Easy only if an editor is built in"]] }, after: ["For real numbers, see [Shopify pricing in India](/blog/shopify-pricing-india) and [the cost of an ecommerce website](/blog/ecommerce-website-development-cost-in-india)."] },
      { heading: "Three examples", text: ["A clothing brand with fifty products and fixed prices should use Shopify. Orders, stock and discounts work from the first day.", "A factory that makes railings to size should use a custom website. No two orders cost the same, so the site has to bring good enquiries, not card payments.", "A teacher who writes every week and sells one course could use WordPress, because the writing is the main thing and the shop is small."] },
      { heading: "Questions to ask before you pay", text: ["Whichever you choose, get clear answers to these."], list: ["What will I pay in the second year?", "Can I change prices, photos and text without a developer?", "Can I take my products, customers and orders with me if I leave?", "In whose name are the domain and the accounts?"] },
    ],
    faqs: [
      { q: "Is Shopify better than WordPress for an online store?", a: "For most small stores it is easier, because hosting, checkout and security come with it. WordPress with WooCommerce gives you more control and has no plan fee, but you are responsible for updates and problems." },
      { q: "Can I use Shopify for a service business?", a: "You can, but you would pay each month for store tools you don't use. A normal website is usually the better fit." },
      { q: "Can I move from WordPress to Shopify later?", a: "Yes. Products, customers and orders can be moved. Redirect every old address to its new page, so that you keep the visitors who come from Google." },
    ],
  },
  {
    slug: "why-your-website-feels-slow",
    topic: "Speed",
    title: "Why your website feels slow, and what to fix first",
    summary: "You don't need to be technical to find the cause. Start with the images.",
    scene: 3,
    date: "2026-12-29", updated: "2026-12-31",
    seoTitle: "Why Is My Website Slow? What to Fix First | Code Clover",
    seoText: "Find out why your website feels slow. Test it like a customer, fix heavy images first, remove unused scripts and keep the page still while it loads.",
    more: { text: "Want someone to do it for you? See", link: "our speed and SEO service", href: "/services/seo-services-for-small-business" },
    answer: "The most common causes of a slow website are heavy images, too many scripts and plugins, and slow hosting. Test the page on a phone with PageSpeed Insights, shrink the images first, then remove what you don't use. If the server itself takes long to answer, look at the hosting.",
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
      { heading: "What counts as fast", text: ["Google measures three things that visitors notice and calls them Core Web Vitals. These are the limits for a good result, measured for most of your real visitors."], table: { head: ["Name", "In plain words", "Good"], rows: [["LCP", "How long until the main picture or heading shows", "2.5 seconds or less"], ["INP", "How quickly the page reacts to a tap", "200 milliseconds or less"], ["CLS", "How much the page jumps while loading", "0.1 or less"]] } },
      { heading: "Find the cause from what you see", text: ["The way a page is slow tells you where to look."], table: { head: ["What you see", "Likely cause", "First step"], rows: [["A white screen, then everything at once", "Slow server, or scripts that block the page", "Check hosting and remove unused scripts"], ["Text first, large photo much later", "The photo is too heavy", "Resize it and save it as WebP"], ["Page is there, but taps do nothing", "Too much JavaScript", "Remove chat, pop-up and tracking tools"], ["Slow only on mobile", "Images and scripts made for desktop", "Send smaller images to phones"], ["Slow only at busy times", "The hosting is too small", "Move to a better plan or host"]] } },
      { heading: "Look at the hosting", text: ["If a page with very little on it is still slow, the server is the problem. Cheap shared hosting puts many websites on one machine, and yours waits its turn.", "Ask your host whether caching is on and where the server is. Visitors in India get a faster answer from a server in or near India, or from a content delivery network that keeps copies close to them."] },
      { heading: "If you use WordPress or Shopify", text: ["On WordPress, count your plugins. Update the ones you need, delete the rest, and use one caching plugin, not three.", "On Shopify you cannot change the server, so look at apps and the theme. Some apps leave code behind after you remove them. Ask a developer to check the theme files if you have tried many."], after: ["If the site is old as well as slow, a rebuild can cost less than repairs. Our [website redesign guide](/blog/website-redesign-services-cost-checklist) helps you decide."] },
    ],
    faqs: [
      { q: "Does website speed affect Google ranking?", a: "Yes, but it is a small part. Google uses Core Web Vitals among many signals, and a helpful page can still rank when it is a little slow. The bigger loss is visitors who leave before the page opens." },
      { q: "What PageSpeed score should I aim for?", a: "Use the score as a guide, not a goal. Look at mobile first, and care most about the three Core Web Vitals. The number moves a little each time you test." },
      { q: "Why is my website slow only on mobile?", a: "Phones have less power and often a weaker connection. Heavy images and scripts that a computer hides become obvious there." },
    ],
    sources: [
      { label: "web.dev: Core Web Vitals", href: "https://web.dev/articles/vitals" },
      { label: "Google: PageSpeed Insights", href: "https://pagespeed.web.dev/" },
    ],
  },
  {
    slug: "what-a-good-product-page-needs",
    topic: "Design",
    title: "Product page design: what a good page needs",
    summary: "A buyer can't touch the product. The page has to answer the questions they would ask in a shop.",
    scene: 2,
    date: "2026-12-29", updated: "2026-12-31",
    seoTitle: "Product Page Design: What a Good Page Needs",
    seoText: "Product page design made simple: clear photos, price and options together, useful facts, delivery and return answers, and honest customer reviews.",
    more: { text: "To see product pages in use, open", link: "the stores in our work", href: "/work" },
    answer: "Good product page design shows clear photos, the name, the price, the options and the buy button together, without scrolling on a phone if you can. Below that come delivery and return answers, the facts in a list, and honest reviews. Everything else is less important than those.",
    sections: [
      { heading: "Show it properly", text: ["Photos do most of the selling. Show the whole product, a close view of the material, and one picture that makes the size clear, such as the product in a hand or being worn. Use the same background and light across your range."] },
      { heading: "Put the basics together", text: ["Name, price, options and the buy button should be visible together, without hunting. On a phone this takes planning, because the photo wants all the space."] },
      { heading: "Describe it, then list it", text: ["Begin with two or three sentences about who the product is for and what it is like to use. Follow with the facts in a list."], list: ["Size and weight", "Material or ingredients", "What is in the box", "Care or storage instructions"] },
      { heading: "Answer the worries", text: ["When will it arrive? What does delivery cost? Can I return it? If the answers are only on a policy page, some buyers will leave to look for them and not come back. Put a short version next to the button."] },
      { heading: "Use real reviews", text: ["Reviews help because they come from someone who isn't selling. Show the honest ones, including those that are not perfect. If you have none yet, leave the space out until you do."] },
      { heading: "The order that works on a phone", text: ["Most shoppers will see your product page on a phone, one part at a time. This order answers their questions as they come up."], list: ["Photos, with the next one just visible at the edge", "Name, price and any discount", "Size, colour or other options", "Buy button, with delivery time and returns in one line below", "Short description, then the facts", "Reviews", "Questions and similar products"] },
      { heading: "Photos worth taking", text: ["Five good pictures do more than fifteen similar ones."], table: { head: ["Photo", "What it answers"], rows: [["Whole product, plain background", "What is it?"], ["Close view", "What is it made of?"], ["In a hand, on a person or in a room", "How big is it?"], ["Back, inside or label", "What am I not being shown?"], ["What arrives in the box", "What do I get for the price?"]] }, after: ["Keep the files small. Heavy photos are a common reason for [a slow website](/blog/why-your-website-feels-slow)."] },
      { heading: "Ideas for different products", text: ["The basics stay the same, but each kind of product has one question that matters most."], table: { head: ["If you sell", "Put this first"], rows: [["Clothing", "A size guide, and the height and size of the model"], ["Jewellery", "Weight, purity, certificate and a photo for scale"], ["Food", "Ingredients, shelf life and storage"], ["Furniture", "Measurements, and how it is delivered and assembled"], ["Machines and parts", "Specifications, a drawing or data sheet, and an enquiry button"]] } },
      { heading: "Help Google understand the product", text: ["Give each product its own title and description. If you copy the text from the maker, your page says the same as every other shop.", "Product structured data tells Google the price, stock and rating, and can make them appear in the results. Many Shopify themes include it. Test one of your pages with Google's Rich Results Test to be sure."], after: ["Planning a store? See what it involves on our [Shopify store development page](/services/shopify-store-development)."] },
    ],
    faqs: [
      { q: "What is product page design?", a: "It is the way a product's photos, price, options, text and buy button are arranged on the page, so that a shopper can understand the product and order it easily." },
      { q: "How long should a product description be?", a: "Long enough to answer the buyer's questions. Two or three sentences and a list of facts are enough for a simple product. A costly or technical one needs more." },
      { q: "Should I show the price if I sell to businesses?", a: "Show it if it is fixed. If it depends on quantity or size, say what it depends on and make asking for a quote easy." },
    ],
  },
  {
    slug: "what-to-do-after-your-website-goes-live",
    topic: "After launch",
    title: "What to do after your website goes live",
    summary: "Launch day is the start. These small habits keep a site useful, safe and easy to find.",
    scene: 4,
    date: "2026-12-29", updated: "2026-12-31",
    seoTitle: "Website Launch Checklist: What to Do After Going Live",
    seoText: "Your website is live. Test your contact form, add it to Google Search Console, keep the facts current, protect your logins and improve it step by step.",
    more: { text: "Need help after launch? Read", link: "how we work and support clients", href: "/services" },
    answer: "In the first week, test your form, phone link and checkout, add the site to Google Search Console and submit the sitemap, and save every login. In the first month, set up a Google Business Profile, ask partners to link to you and watch which pages people visit. After that, one check a month is enough.",
    sections: [
      { heading: "Test every way to reach you", text: ["On the first day, send yourself a message through the contact form, tap the phone number on a mobile and place a test order if you have a store. Repeat this once a month. A broken form gives no warning. It just goes quiet."] },
      { heading: "Tell Google you exist", text: ["Add your site to Google Search Console, which is free. It shows the searches that lead people to you and warns you about pages with problems. If you serve a local area, set up a Google Business Profile as well."] },
      { heading: "Keep the facts current", text: ["Old prices, last year's offer and a phone number that no longer works cost you trust. Choose a day each month to read your own site from top to bottom."] },
      { heading: "Protect the logins", text: ["Your website has several keys. Keep a list of them somewhere safe, and turn on two-step login wherever it is offered."], list: ["Domain account", "Hosting account", "Store or website admin", "Business email"] },
      { heading: "Improve one thing at a time", text: ["After a few weeks you will know which pages people visit and what they ask you about. Pick the most common question and answer it on the site. Then pick the next one."] },
      { heading: "Website launch checklist by week", text: ["Use this as a plan for the first three months."], table: { head: ["When", "What to do"], rows: [["Day 1", "Test the contact form, phone link, WhatsApp button and a full order"], ["Day 1", "Open the site on two phones and one computer"], ["Week 1", "Add the site to Search Console and submit the sitemap"], ["Week 1", "Check that analytics counts your own visit"], ["Week 1", "Save all logins and turn on two-step login"], ["Week 2", "Set up your Google Business Profile, with photos"], ["Week 2", "Add the new address to social profiles, email signatures and bills"], ["Month 1", "Check which pages Google has listed"], ["Month 2", "Answer the question customers ask most, on its own page"], ["Month 3", "Compare enquiries with the month before launch"]] }, after: ["The Google part has its own guide with every step: [how to submit your website to Google](/blog/submit-website-to-google-search)."] },
      { heading: "What to expect from Google at first", text: ["A new site does not get visitors from Google on the first day. Pages have to be found and read before they can appear, which can take days or weeks, and good positions take longer.", "Until then, visitors come from places you control. Send the link to past customers, put it on your packaging and use it in every message."] },
      { heading: "Backups and updates", text: ["Ask your developer two questions: where is the backup, and when was it last tested? A backup nobody has tried may not work.", "If your site uses WordPress, updates matter for safety and should happen every month. Our guide on [website maintenance cost](/blog/website-maintenance-cost-in-india) shows what a yearly plan should include."] },
    ],
    faqs: [
      { q: "How soon will my new website bring customers?", a: "People you send to it can contact you on the first day. Visitors from Google usually take longer, often some months, because a new site has to earn its place." },
      { q: "How often should I update my website?", a: "Correct wrong facts at once. Beyond that, one useful improvement a month is better than a large change once a year." },
      { q: "Do I need a maintenance plan?", a: "You need someone responsible for updates, backups and small fixes. That can be a yearly plan or a person in your team who knows how." },
    ],
  },
];

export const posts: Post[] = [...costPosts, ...erpPosts, ...choosingPosts, ...googlePosts, ...shortGuides];

/** All the words a reader sees in the article. */
export const wordCount = (post: Post) =>
  [
    post.summary, post.answer ?? "",
    ...post.sections.flatMap((s) => [s.heading, ...s.text, ...(s.table ? [...s.table.head, ...s.table.rows.flat()] : []), ...(s.list ?? []), ...(s.after ?? [])]),
    ...(post.faqs ?? []).flatMap((f) => [f.q, f.a]),
  ].join(" ").replace(/\]\([^)]*\)/g, "]").split(/\s+/).filter(Boolean).length;

export const readingTime = (post: Post) => `${Math.max(1, Math.round(wordCount(post) / 200))} min read`;

export const anchor = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
