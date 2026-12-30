// Guides about ERP software. Prices have a source in "sources".
import type { Post } from "@/blog-content";

const kode = { label: "Kode Studio: ERP software cost in India, ready-made and custom", href: "https://kodestudio.in/cost/erp-development-cost" };
const anay = { label: "It's Anay: manufacturing ERP software cost in India", href: "https://itsanay.com/blog/manufacturing-erp-software-cost-india" };
const mango = { label: "Cartoon Mango: custom ERP for Indian manufacturing SMEs", href: "https://www.cartoonmango.com/insights/custom-erp-indian-manufacturing-sme-guide" };
const checked = "30 December 2026";

export const erpPosts: Post[] = [
  {
    slug: "erp-software-cost-in-india", topic: "ERP", scene: 5, date: "2026-12-30", checked,
    title: "ERP software cost in India: ready-made or custom",
    summary: "One seller quotes a small monthly fee, another asks for lakhs. Compare them over three years and the answer often changes.",
    seoTitle: "ERP Software Cost in India: Ready-Made vs Custom (2027)",
    seoText: "ERP software cost in India explained: per-user fees, custom ERP prices by module, setup, data transfer and a three-year comparison you can copy.",
    answer: "Ready-made ERP software in India usually costs ₹1,000 to ₹5,000 per user a month, plus ₹1 lakh to ₹10 lakh for setup. A custom ERP for a small or mid-size business is mostly ₹2 lakh to ₹15 lakh to build, with yearly hosting and support of about ₹20,000 to ₹1,50,000. Larger systems cost much more.",
    more: { text: "Want to know what your process would need?", link: "See our custom ERP service", href: "/services/custom-erp-development" },
    sections: [
      { heading: "The two ways to pay", text: ["Ready-made ERP is rented. You pay for each person who logs in, for as long as you use it. Custom ERP is built. You pay more at the start and less later, and no fee is added when you hire someone."], table: { head: ["", "Ready-made", "Custom"], rows: [
        ["Main cost", "₹1,000 to ₹5,000 per user a month", "₹2 lakh to ₹15 lakh once"],
        ["Setup", "₹1 lakh to ₹10 lakh or more", "Part of the build"],
        ["Yearly cost", "Grows with the number of users", "About ₹20,000 to ₹1,50,000"],
        ["Time", "Faster if your process is common", "Longer, but can go live in parts"],
        ["Fit", "You adjust to the software", "The software follows your process"],
      ] }, after: ["These are published ranges from Indian providers, not our prices. Sources differ a lot. One guide for manufacturers starts a basic custom system at ₹15 lakh, so always compare what is included."] },
      { heading: "Custom ERP cost by module", text: ["Asking for the price of an ERP is like asking for the price of a building. Ask for the price of each room. This list comes from one Indian provider and shows how the parts compare."], table: { head: ["Module", "Published range"], rows: [
        ["Stock and warehouse", "₹75,000 to ₹3,00,000"],
        ["Purchase", "₹50,000 to ₹2,00,000"],
        ["Sales, dispatch and invoices", "₹75,000 to ₹3,00,000"],
        ["Production and job cards", "₹1,00,000 to ₹4,00,000"],
        ["Staff and payroll", "₹75,000 to ₹2,50,000"],
        ["Reports and dashboards", "₹40,000 to ₹2,00,000"],
        ["Dealer portal", "₹75,000 to ₹3,00,000"],
      ] }, after: ["Production is often the most expensive part, because no two factories work alike. Reports look small but decide whether the owner uses the system, so don't cut them first."] },
      { heading: "A three-year comparison", text: [
        "Take a company with 15 people who need a login. Ready-made software at ₹2,000 per user costs ₹30,000 a month. Over three years that is ₹10,80,000. Add ₹2,00,000 for setup and the total is ₹12,80,000.",
        "Suppose a custom system for the same company costs ₹7,00,000 to build and ₹75,000 a year to run. Over three years the total is ₹9,25,000.",
        "Now change one number. With five users, the ready-made option costs ₹5,60,000 and wins easily. The number of users matters more than almost anything else, so count them honestly, including the people who only need to look something up.",
      ], after: ["Both examples are our own calculation with round numbers. Put your real quotes in their place."] },
      { heading: "Costs that are easy to miss", text: ["The licence or the build is only part of the bill. Ask about each of these before you sign."], list: [
        "Cleaning and moving old data, often ₹50,000 to ₹3 lakh together with training",
        "Changes to a ready-made system so that it fits you",
        "Connections to accounting software, a website, a scale or a courier",
        "Barcode scanners, printers, tablets and better internet",
        "Your own team's time during testing",
        "A few weeks of double work while old and new run together",
      ] },
      { heading: "What pushes the price up", text: ["Two companies of the same size can get very different quotes. These are the usual reasons."], list: [
        "Several branches or warehouses",
        "Work sent to outside parties and received back",
        "Batch numbers, expiry dates or test reports",
        "Different prices for each customer",
        "Approval by several people before an order moves",
        "Use without internet on the shop floor",
      ], after: ["You can leave some of these for later. If a rule is needed once a month, a note in the system may be enough for the first year."] },
      { heading: "When you should not buy an ERP", text: [
        "If you only need invoices, GST returns and accounts, an accounting package does the job for far less. If five people share one clean Excel file and it works, wait. An ERP does not repair a process that nobody follows.",
        "Write down three problems that cost you money every month. Stock that does not match, late dispatch and payments nobody chased are good examples. If you can't find three, spend the money elsewhere.",
      ] },
      { heading: "How to lower the cost safely", text: ["You can spend less without buying something you will replace in two years."], list: [
        "Start with one or two modules that solve a real problem",
        "Clean your item and customer lists before the project starts",
        "Choose one person in your company who can decide",
        "Keep your accounting package if your accountant is happy with it",
        "Ask for the price of each module on its own line",
        "Get ownership of data and code in writing",
      ], after: ["If you are a manufacturer, read [ERP software for manufacturing industries](/blog/erp-software-for-manufacturing-industries) next. It explains which module to begin with."] },
      { heading: "Questions to ask every provider", text: ["Send the same list to each one and compare the answers side by side."], list: [
        "What exactly is included in this price, module by module?",
        "What will I pay in year two and year three?",
        "What happens to the price when I add ten people?",
        "Who moves my old data, and who checks it?",
        "Can I export all my data if I leave?",
        "Can I speak to a client who has used it for a year?",
        "What does a small change cost after launch?",
      ] },
    ],
    faqs: [
      { q: "How much does ERP software cost in India?", a: "Ready-made software is usually ₹1,000 to ₹5,000 per user a month plus setup. A custom ERP for a small or mid-size business is mostly ₹2 lakh to ₹15 lakh to build. Large companies pay far more." },
      { q: "Is there free ERP software for small businesses?", a: "Yes. ERPNext, for example, is open-source and has no licence fee. You still pay for hosting, setup, changes and training, so free software is not a free project." },
      { q: "Is a custom ERP cheaper than ready-made?", a: "With many users or an unusual process it can be, over several years. With a few users and a common process, ready-made is usually cheaper. Compare three years, not the first month." },
      { q: "Is Tally an ERP?", a: "Tally is mainly known for accounting, billing and stock. Many small businesses need nothing more. A manufacturing ERP also follows production, job work and each order through every stage." },
    ],
    sources: [kode, anay, mango],
  },
  {
    slug: "erp-software-for-manufacturing-industries", topic: "ERP", scene: 5, date: "2026-12-30", checked,
    title: "ERP software for manufacturing industries: what a small factory needs",
    summary: "You don't need every module in the brochure. Find the one place where your factory loses time, and start there.",
    seoTitle: "ERP Software for Manufacturing Industries: Small Factory",
    seoText: "ERP software for manufacturing industries, explained for small factories: which modules matter, where to start, what it costs and how to avoid a failed project.",
    answer: "ERP software for manufacturing industries connects raw material, production, stock, dispatch and payments in one system. A small factory should start with stock and orders, then add production and job work. Published prices for a custom system in a small Indian factory begin around ₹2 lakh to ₹8 lakh.",
    more: { text: "Have a factory in Rajkot, Morbi or anywhere in India?", link: "See how we build custom ERP", href: "/services/custom-erp-development" },
    sections: [
      { heading: "Signs that your factory has outgrown Excel", text: ["Excel is a fine tool until several people need the same number at the same moment. These are the signs that you have passed that point."], list: [
        "The stock in the file and the stock on the shelf never match",
        "A customer asks for an order and three people have to be called",
        "Material runs out in the middle of a job",
        "Nobody knows what is lying with outside job workers",
        "You find out in March which product lost money in June",
        "Work stops when one particular person is on leave",
      ], after: ["One of these is normal. Four of them mean you are already paying for an ERP, only without having one."] },
      { heading: "The modules, in plain words", text: ["Sales material makes these sound difficult. Each one answers a simple question."], table: { head: ["Module", "The question it answers", "Need it early?"], rows: [
        ["Stock", "What do I have, and where is it?", "Yes"],
        ["Orders and dispatch", "What did I promise, and when?", "Yes"],
        ["Purchase", "What must I buy, from whom, at what rate?", "Soon after"],
        ["Bill of materials", "What goes into one finished piece?", "Before production"],
        ["Production", "Which stage has each job reached?", "Second phase"],
        ["Job work", "What is lying outside, and with whom?", "Second phase, if you use it"],
        ["Quality", "Did this batch pass, and who checked it?", "When customers ask for it"],
        ["Payroll", "Who worked, and what do I owe them?", "Can wait"],
      ] } },
      { heading: "Where to start", text: [
        "Start with stock. Production, purchase and dispatch all depend on it, so a wrong stock number makes every other screen wrong too. It is also where people see a result in the first month.",
        "Count everything once, properly. Give each item one name and one code. Many factories have the same bolt under four names, and no software can repair that for you. It is dull work, and it decides whether the project succeeds.",
        "Then add orders. Once stock and orders live together, the system can tell you what you can promise and what you must buy.",
      ] },
      { heading: "One order, from start to finish", text: ["This made-up example shows how the parts connect. A customer orders 500 brackets."], list: [
        "Sales enters the order with the date and the price",
        "The system checks finished stock and finds 120 pieces",
        "It shows how much sheet metal the other 380 need, and that you are short",
        "Purchase sends an order to the supplier with the usual rate",
        "Production opens a job card and marks each stage as it finishes",
        "The plating work goes outside, and the system remembers how many pieces left",
        "Quality approves the lot and dispatch prints the packing list",
        "The payment appears in the list until it is received",
      ], after: ["Nobody had to call anyone to ask where the order was. For many owners that alone is the reason to do it."] },
      { heading: "Ready-made or custom for a factory?", text: [
        "Ready-made manufacturing software is a good choice if your process is common, such as simple assembly from bought parts. You get a tested system and start sooner.",
        "Custom makes sense when the way you work is your strength: special job work, several units of measure, pricing by weight and by design, or stages that change with each order. Then a standard system needs so many changes that you pay twice.",
        "There is a third way. Use an open-source system such as ERPNext and pay someone to set it up and adjust it. You save the licence but still need a person who understands it.",
      ] },
      { heading: "What it costs a small factory", text: ["One published guide gives these ranges for a custom system in a small Indian factory."], table: { head: ["Scope", "Published range"], rows: [
        ["Basic system", "₹2 lakh to ₹8 lakh"],
        ["With job work", "₹4 lakh to ₹8 lakh"],
        ["With material planning, quality and batches", "₹7 lakh to ₹18 lakh"],
      ] }, after: ["Another guide starts a system with stock, production, purchase, sales and accounts at ₹15 lakh. The gap shows how much the word ERP can cover. Our guide to [ERP software cost in India](/blog/erp-software-cost-in-india) compares ready-made and custom over three years."] },
      { heading: "Why ERP projects fail in small factories", text: ["The software is rarely the main reason. People and data are."], list: [
        "Everything is switched on in one day",
        "The owner wants it, but the storekeeper was never asked",
        "Item names were not cleaned before the move",
        "Screens are too slow or too long for the shop floor",
        "Staff keep the old register, so two different truths exist",
        "Nobody in the company is responsible for the system",
      ], after: ["Bring the storekeeper and the supervisor into the first meeting. They know the exceptions that never appear in a flow chart. If they help to design the screen, they will use it."] },
      { heading: "A 90-day plan for the first step", text: ["This is a sensible pace for a small factory that begins with stock and orders. A bigger scope needs more time."], table: { head: ["Weeks", "What happens"], rows: [
        ["1 to 2", "Follow real orders, write the process down, choose the first module"],
        ["3 to 4", "Clean item names, customers and suppliers"],
        ["5 to 9", "Build or set up, with a short demo every week"],
        ["10 to 11", "Count stock, train the team, run old and new together"],
        ["12 to 13", "Switch over, fix small problems, list what comes next"],
      ] }, after: ["After that, live with it for a month before you add production. Your team will tell you what the next step should be, and it may not be what you expected."] },
    ],
    faqs: [
      { q: "Which ERP is best for a small manufacturing company?", a: "The one your team will use every day. If your process is common, compare ready-made systems first. If you depend on job work, special pricing or unusual stages, a custom system may fit better." },
      { q: "What are the main modules of a manufacturing ERP?", a: "Stock, purchase, bill of materials, production, job work, quality, sales, dispatch and payments. A small factory does not need all of them at once." },
      { q: "How long does it take to set up an ERP in a factory?", a: "A first module can take around three months with data cleaning and training. A full system often takes much longer. Go in steps, so that each part is in use before the next begins." },
      { q: "Can workers use an ERP on a phone?", a: "Yes, if the system is designed for it. Short forms, large buttons and local words make a big difference on a shop floor." },
    ],
    sources: [anay, mango, kode],
  },
];
