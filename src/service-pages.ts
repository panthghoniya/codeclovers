// One page per service, at /services/<slug>. "scene" is the drawing: see ServiceScenes.tsx.
// In "answer" and "points" you can write links as [words](/address).

export type ServicePage = {
  slug: string; name: string; scene: number;
  title: string; seoTitle: string; seoText: string;
  answer: string;
  includesTitle: string[]; includes: { name: string; text: string }[];
  tableTitle: string[]; tableText: string; table: { head: string[]; rows: string[][] };
  points: { title: string[]; items: { name: string; text: string }[] };
  guides: string[]; // blog slugs
  faqs: { q: string; a: string }[];
  closing: { title: string[]; text: string };
};

export const servicePages: ServicePage[] = [
  {
    slug: "custom-erp-development", name: "Custom ERP", scene: 5,
    title: "Custom ERP software built around the way you work",
    seoTitle: "Custom ERP Software Development in India | Code Clover",
    seoText: "Custom ERP software development for manufacturers, traders and exporters: stock, purchase, production and sales in one system. Start with one module.",
    answer: "A custom ERP is one system for your stock, purchase, production, sales and reports, made to follow your own process. It suits you when Excel files and phone calls no longer keep up, and ready-made software does not fit. You can start with one or two modules and add the rest later.",
    includesTitle: ["Modules you", "can choose"],
    includes: [
      { name: "Stock", text: "Raw material, finished goods and scrap in one place, with a warning before something runs out." },
      { name: "Purchase", text: "Supplier rates, purchase orders, goods received and what is still pending." },
      { name: "Production", text: "Job cards, material used, work sent outside and the stage each order has reached." },
      { name: "Sales and dispatch", text: "Quotations, orders, packing lists and dispatch, so nobody has to ask where an order is." },
      { name: "Payments", text: "Who has paid, who is late and by how many days, for each customer and supplier." },
      { name: "Reports and logins", text: "Daily numbers for the owner, and separate logins so each person sees only their own work." },
    ],
    tableTitle: ["Do you need", "an ERP?"],
    tableText: "Be honest here. A custom system costs money and needs your team's time, so it should solve a problem you can name.",
    table: { head: ["Your situation", "What we would suggest"], rows: [
      ["You only need bills and accounts", "Use an accounting package. You don't need an ERP yet"],
      ["Your process is common and you can change your habits", "Look at ready-made ERP software first"],
      ["Stock never matches and orders are tracked in Excel or on WhatsApp", "Start with a stock and order module"],
      ["You have job work, special pricing or steps no software supports", "A custom ERP is worth a serious look"],
      ["You pay per user and the bill grows with your staff", "Compare three years of fees with the cost of your own system"],
    ] },
    points: { title: ["How an ERP", "project runs"], items: [
      { name: "We watch the work first", text: "Before any screen is designed, we follow one real order from enquiry to payment. We write down who touches it, which register or file they use and where it gets stuck. That page becomes the plan, and you approve it." },
      { name: "One module goes live first", text: "We start with the part that hurts most, often stock or orders. Your team uses it with real data while the next part is planned. You see value early, and you can stop or change direction without losing everything." },
      { name: "Your old data comes along", text: "Item lists, customers, suppliers and opening stock usually sit in Excel or an accounting package. They need cleaning before they are moved. We agree who does this at the start, because poor data is a common reason for an ERP to fail." },
      { name: "Both systems run side by side", text: "For a short time you keep the old way and the new system together. When the numbers match, you switch. It is extra work for a few weeks, and it saves you from a bad surprise." },
      { name: "Screens your team can use", text: "Many people on a shop floor use a phone, not a desk. We keep forms short, use the words your team already uses and show only the buttons a person needs. If a screen needs a long manual, it needs another design." },
      { name: "Changes after launch", text: "Your business will change and the system has to follow. Agree on support, hosting and the price of changes before you start. Also agree in writing who owns the code and the data." },
    ] },
    guides: ["erp-software-cost-in-india", "erp-software-for-manufacturing-industries"],
    faqs: [
      { q: "What is a custom ERP?", a: "It is business software made for one company. It brings stock, purchase, production, sales and reports into one system and follows that company's own steps, instead of asking the company to follow the software." },
      { q: "How much does a custom ERP cost in India?", a: "Published prices for small and mid-size businesses are mostly between ₹2 lakh and ₹15 lakh, and larger systems cost more. The number of modules, data transfer and connections to other software decide the price. We give a price after we have seen your process." },
      { q: "Can I start with only one module?", a: "Yes, and we recommend it. Begin with the area that causes the most trouble, use it for real work and then decide on the next one." },
      { q: "Can it work with Tally or Excel?", a: "Data can usually be moved from Excel, and many businesses keep their accounting package and connect it or export to it. What is possible depends on your version and setup, so we check this before we give a price." },
      { q: "How long does an ERP take to build?", a: "A single module takes weeks, while a full system takes months. It depends on the modules, how clean your data is and how quickly your team can test. You get dates in the plan before work starts." },
    ],
    closing: { title: ["Show us how", "you work today"], text: "We Will Tell You If An ERP Is Worth It" },
  },
  {
    slug: "custom-website-development", name: "Website development", scene: 0,
    title: "Custom website development for businesses that need enquiries",
    seoTitle: "Custom Website Development Company in Gujarat",
    seoText: "Custom website development for manufacturers, exporters and service businesses in India. Fast pages, clear structure, basic SEO and support after launch.",
    answer: "We design and build custom websites that load fast, explain what you do and make it easy to contact you. Most take one to three weeks once the plan is agreed and your content is ready. You see the plan, the design and the launch date before we write any code.",
    includesTitle: ["What your", "site includes"],
    includes: [
      { name: "A plan of pages", text: "Which pages you need, what each one has to do and what you will send us." },
      { name: "Design made for you", text: "Your colours, your photos and a layout that suits your buyers. You see it before we build." },
      { name: "Works on every screen", text: "Checked on mobile, tablet and desktop before it goes live." },
      { name: "Easy ways to contact you", text: "WhatsApp, phone, email and forms, placed where people look for them." },
      { name: "Ready for Google", text: "Page titles, descriptions, a sitemap and clean structure from the first day." },
      { name: "Support after launch", text: "Help with updates, fixes and improvements when your business changes." },
    ],
    tableTitle: ["What buyers", "look for"],
    tableText: "The same template does not suit every business. We begin with the questions your buyers ask before they call you.",
    table: { head: ["Your business", "What the site should lead with"], rows: [
      ["Manufacturer", "Product range, process, materials, quality checks"],
      ["Exporter or trader", "What you supply, packing, countries, languages"],
      ["Service business", "What you do, who does it, how to book"],
      ["Shop or brand", "Products and photos, then a way to buy"],
      ["New business", "One clear sentence, proof that you are real, one button"],
    ] },
    points: { title: ["How we", "build it"], items: [
      { name: "Custom does not mean complicated", text: "We use modern tools such as Next.js and React, which let pages open quickly and give us full control of the layout. For you it means a site that does not depend on a pile of plugins that need updating every week." },
      { name: "Speed is part of the job", text: "Many people will open your site on mobile data. We compress images, load things only when they are needed and test pages before launch. Our guide on [slow websites](/blog/why-your-website-feels-slow) explains what usually goes wrong." },
      { name: "Motion with a reason", text: "Movement can explain a product or guide the eye. It can also annoy people. We use it where it helps, and visitors who switch off animation on their device get a calm version." },
      { name: "Real examples", text: "Zolon Hardware leads with its railing range and then shows how the railings are made. Shapet Induction puts trust on the first screen for buyers in other countries. You can open these and more on our [work page](/work)." },
      { name: "If you already have a website", text: "We can redesign it. We look at which pages bring visitors, keep what works and redirect old addresses so that you do not lose your place on Google. See the [redesign checklist](/blog/website-redesign-services-cost-checklist)." },
    ] },
    guides: ["website-development-cost-in-india", "website-for-small-business", "web-development-company-in-rajkot", "what-to-have-ready-before-a-website-project"],
    faqs: [
      { q: "How much does a custom website cost?", a: "It depends on the number of layouts, the features and whether your content is ready. Published prices in India for a basic business website are usually ₹20,000 to ₹50,000. Tell us what you need and we will give you a price for your own site." },
      { q: "How long does it take?", a: "Most websites take between one and three weeks after the plan is agreed. Missing text and photos are the usual cause of delay." },
      { q: "Can I update the site myself?", a: "That depends on what you want to change and how often. Tell us at the start, because an admin panel is planned differently from a site that changes twice a year." },
      { q: "Do you work with clients outside Gujarat?", a: "Yes. We talk by phone, WhatsApp and email, so your city does not matter." },
    ],
    closing: { title: ["Let's plan", "your website"], text: "Tell Us What Your Buyers Ask You" },
  },
  {
    slug: "shopify-store-development", name: "Shopify stores", scene: 1,
    title: "Shopify store development for brands that want to sell online",
    seoTitle: "Shopify Store Development Services | Code Clover",
    seoText: "Shopify store development in India: store setup, theme design, product pages, payment and delivery settings, speed and training. See what is included.",
    answer: "We set up and design Shopify stores with clear product pages, a smooth checkout and a theme that matches your brand. We help with payment, delivery and tax settings, and show you how to run the store yourself. A simple store can be ready faster than a full website.",
    includesTitle: ["What your", "store includes"],
    includes: [
      { name: "Store setup", text: "The account stays in your name. We set up the store, the domain and the basic settings with you." },
      { name: "Theme and design", text: "A good theme changed to suit your brand, or a custom design when you need one." },
      { name: "Product pages", text: "Photos, options, price, delivery and returns, in the order shoppers look for them." },
      { name: "Payment and delivery", text: "UPI, cards and cash on delivery through a provider that you choose, with your delivery rules." },
      { name: "Speed", text: "Light images and only the apps you need, so the store opens quickly on a phone." },
      { name: "Training", text: "You learn to add products, change prices and handle orders without calling us." },
    ],
    tableTitle: ["Which kind of", "store fits?"],
    tableText: "Start with the simplest store that can sell. You can add more when orders tell you what is missing.",
    table: { head: ["You are", "A good start"], rows: [
      ["Testing a new product idea", "Free theme, a few products, your own photos"],
      ["A shop going online", "Ready theme with your branding and clear delivery rules"],
      ["A growing brand", "Better product pages, reviews, faster theme"],
      ["Selling to dealers", "Catalogue and enquiry first, or special pricing rules"],
      ["Moving from another platform", "Products, customers and old links moved with care"],
    ] },
    points: { title: ["Good to know", "before you start"], items: [
      { name: "Shopify has its own fees", text: "You pay Shopify a monthly or yearly plan, and in India also a fee on orders paid through an outside gateway. Our guide to [Shopify pricing in India](/blog/shopify-pricing-india) shows the real monthly cost, with GST." },
      { name: "Photos sell more than design", text: "A plain store with honest, sharp photos will beat a beautiful store with poor ones. Use the same light and background for every product. If you are not sure what to shoot, ask us before you book a photographer." },
      { name: "Fewer apps, fewer problems", text: "Each app can add a monthly fee and slow the store. We use what Shopify already offers first and add an app only when it solves a problem you can name." },
      { name: "The store belongs to you", text: "The Shopify account, domain and payment gateway should be in your name from the first day. We work with staff access that you can remove at any time." },
      { name: "Shopify is not always the answer", text: "If you quote a different price to each buyer or sell a service, another kind of site may suit you better. Read [Shopify or a custom website](/blog/shopify-or-custom-website) and decide before you pay for a plan." },
    ] },
    guides: ["shopify-website-development-cost-in-india", "shopify-pricing-india", "hire-shopify-developer-india", "what-a-good-product-page-needs"],
    faqs: [
      { q: "How much does Shopify store development cost?", a: "Published prices in India start around ₹25,000 for a basic store and go to ₹1,20,000 for a standard business store. Custom design costs more. The Shopify plan and payment fees are separate." },
      { q: "Can you improve a store I already have?", a: "Yes. We can review the design, product pages and speed of your present store and suggest what to change first." },
      { q: "Will my store accept UPI and cash on delivery?", a: "Yes. UPI and cards work through a payment gateway such as Razorpay, Cashfree or PayU. Cash on delivery can be switched on in the store settings." },
      { q: "Can I manage the store myself?", a: "Yes. Shopify is made for owners. We show you how to add products, change prices and follow orders before we hand it over." },
    ],
    closing: { title: ["Open your", "online store"], text: "Send Us Your Product List To Begin" },
  },
  {
    slug: "seo-services-for-small-business", name: "Speed and SEO", scene: 3,
    title: "SEO services for small businesses, starting with a fast website",
    seoTitle: "SEO Services for Small Business in India | Code Clover",
    seoText: "SEO services for small business: speed fixes, page titles, site structure, local search and helpful content. Clear work, honest reports and no ranking promises.",
    answer: "We make your website quicker and easier for Google to understand, then help you build pages that answer what your customers search for. The work covers technical fixes, page titles, structure, local search and content. Nobody can promise first place on Google, and we don't either.",
    includesTitle: ["What we", "work on"],
    includes: [
      { name: "Website check", text: "We look at speed, errors, titles, links and mobile use, and give you a list in order of importance." },
      { name: "Speed", text: "Smaller images, less code and faster loading, measured before and after." },
      { name: "Titles and structure", text: "Each page gets one clear topic, a proper title and headings that make sense." },
      { name: "Keyword research", text: "The words your buyers really use, how many people search them and how hard they are to win." },
      { name: "Local search", text: "Business details that match everywhere and a complete Google Business Profile." },
      { name: "Content and AI search", text: "Useful pages with direct answers, which also help tools such as ChatGPT understand you." },
    ],
    tableTitle: ["What to", "fix first"],
    tableText: "SEO is a long list, and most small sites need only a few things from it. This is where we usually begin.",
    table: { head: ["What you see", "Likely first step"], rows: [
      ["Your site does not appear for its own name", "Check indexing and Search Console"],
      ["People visit but nobody contacts you", "Improve the page and the contact button before adding traffic"],
      ["The site is slow on a phone", "Images, scripts and hosting"],
      ["You appear on page two or three", "Improve that page and link to it from others"],
      ["Local customers can't find you", "Google Business Profile and local pages"],
    ] },
    points: { title: ["What honest", "SEO looks like"], items: [
      { name: "It takes time", text: "Google has to read your pages, compare them with others and see how people respond. For a new site this takes months. Speed fixes and corrected titles can help sooner, but steady work brings the lasting result." },
      { name: "We measure the right things", text: "Position on one keyword tells you little. We look at impressions, clicks and, above all, enquiries. The numbers come from your own Search Console and analytics, so you can check them yourself." },
      { name: "Content for people", text: "We don't fill a site with a hundred pages that say the same thing. One page that properly answers a buyer's question is worth more. You know your customers best, so we will ask you what they ask." },
      { name: "No tricks", text: "Bought links, fake reviews and hidden text can bring a penalty that takes a long time to repair. We stay away from them, even when a competitor seems to get away with it." },
      { name: "Ready for AI answers", text: "More people now ask an AI tool before they open a website. Clear facts and direct answers help there too. Read our guide on [generative engine optimization](/blog/generative-engine-optimization-for-small-business)." },
    ] },
    guides: ["submit-website-to-google-search", "generative-engine-optimization-for-small-business", "why-your-website-feels-slow", "what-to-do-after-your-website-goes-live"],
    faqs: [
      { q: "How long does SEO take for a small business?", a: "Expect some months before you see steady results, and longer in a crowded market. Technical fixes can show an effect sooner. Be careful with anyone who promises a date." },
      { q: "Can you guarantee first place on Google?", a: "No, and Google says that nobody can. We can promise clear work, a list of what was done and numbers you can check yourself." },
      { q: "Do I need SEO if I run Google Ads?", a: "Ads bring visitors while you pay. SEO builds pages that can keep bringing them. A fast, clear website helps both, so begin there." },
      { q: "Can you work on a website you did not build?", a: "Usually yes, if we get access and the system allows changes. We check the site first and tell you if a rebuild would make more sense." },
    ],
    closing: { title: ["Find out what", "holds you back"], text: "Send Us The Link To Your Website" },
  },
];
