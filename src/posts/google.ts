// Guide about getting a new website into Google.
import type { Post } from "@/blog-content";

export const googlePosts: Post[] = [
  {
    slug: "submit-website-to-google-search",
    topic: "SEO",
    title: "How to submit your website to Google Search",
    summary: "Submitting a site is free and takes about fifteen minutes. Getting every page listed takes longer. Here are the steps, and what to do if Google lists only one page.",
    scene: 3,
    date: "2026-12-31",
    seoTitle: "How to Submit Your Website to Google Search (Free Steps)",
    seoText: "Submit your website to Google for free: verify it in Search Console, send your sitemap, request indexing, and fix pages that Google has not listed yet.",
    more: { text: "Want us to check why your pages are missing? See", link: "our speed and SEO service", href: "/services/seo-services-for-small-business" },
    answer: "Open Google Search Console, add your domain and prove that you own it. Then submit your sitemap and use URL Inspection to request indexing for your most important pages. It costs nothing. Google says crawling can take from a few days to a few weeks, and it does not promise to list every page.",
    sections: [
      { heading: "What submitting really does", text: [
        "Google finds most pages by following links. A new site has few links pointing to it, so Google may not know it exists. Submitting tells Google where to look. It does not buy you a place in the results, and it does not push you up the list.",
        "Three separate things have to happen: Google finds the page, reads it, and then decides to keep it in its index. Only pages in the index can appear in a search.",
      ] },
      { heading: "Step 1: add your site to Search Console", text: [
        "Search Console is Google's free tool for site owners. Sign in with a Google account that belongs to your business, not to your developer, and add your site.",
        "You will see two choices. \"Domain\" covers every version of your address and is checked with a DNS record at the company where you bought the domain. \"URL prefix\" covers one exact address and can be checked with a small tag on your page. Choose Domain if you can reach your DNS settings.",
      ] },
      { heading: "Step 2: submit your sitemap", text: [
        "A sitemap is a file that lists your pages. On most websites it is at yourdomain.com/sitemap.xml. Shopify makes one for every store by itself. Open the address in your browser first, to be sure that it works.",
        "In Search Console, open Sitemaps, type the address and press Submit. You only do this once. Google comes back to the file by itself when it changes.",
      ] },
      { heading: "Step 3: request indexing for your main pages", text: [
        "Paste a full page address into the search bar at the top of Search Console. If it says the page is not on Google, press \"Test live URL\" to see whether Google can open it, and then \"Request indexing\".",
        "There is a daily limit, so begin with the pages that bring you customers. Asking again for the same page does not make it faster.",
      ], list: [
        "Your home page",
        "Your main service, category or collection pages",
        "Your contact page",
        "Your strongest guide or best-selling product",
      ] },
      { heading: "Why Google has listed only one page", text: [
        "This is normal for a site that is a few days old. The home page usually comes first and the others follow. The Pages report in Search Console gives a reason for each address that is missing. These are the ones you will see most.",
      ], table: {
        head: ["What the report says", "What it means", "What to do"],
        rows: [
          ["Discovered, currently not indexed", "Google knows the address but has not opened it yet", "Wait, and link to the page from your home page and other pages"],
          ["Crawled, currently not indexed", "Google read the page and has not kept it for now", "Make the page more useful and less like your other pages"],
          ["Page with redirect", "The address sends visitors to another one", "Nothing, if the new address is correct"],
          ["Alternate page with proper canonical tag", "It is a second address for a page Google already has", "Nothing, this is how it should work"],
          ["Excluded by noindex tag", "Your own page tells Google to stay away", "Remove the tag if you want the page listed"],
          ["Not found (404)", "The address does not exist", "Fix the link that points to it, or redirect the address"],
        ],
      } },
      { heading: "How to help Google along", text: [
        "You cannot force Google to list a page, but you can give it better reasons to. Links are the first one. A page that nothing links to looks unimportant, so mention it where a reader would want it.",
        "Links from other websites help even more, because they show that someone else knows your business. Honest ones are easy to start with: your Google Business Profile, your social profiles, trade directories that customers really use, suppliers, and clients who are happy to name you.",
      ], list: [
        "Link to each important page from your home page or menu",
        "Give every page its own subject, title and text",
        "Remove or join pages that say almost the same thing",
        "Keep pages quick, above all on a phone",
      ], after: [
        "Avoid anyone who sells hundreds of links or \"instant indexing\". Google treats links made only to raise a ranking as spam. If your pages are slow, begin with [why your website feels slow](/blog/why-your-website-feels-slow).",
      ] },
      { heading: "When to worry", text: [
        "Give a new site a few weeks. Look at the Pages report once a week and check that the number of indexed pages is rising, even slowly.",
        "Look closer if Google cannot open your pages, if important pages say noindex, or if nothing has changed after a month or two. Those are faults or quality problems, and waiting will not fix them.",
      ] },
    ],
    faqs: [
      { q: "Is it free to submit a website to Google?", a: "Yes. Search Console, sitemaps and indexing requests are all free. Google does not accept payment to list a page in its normal results. Ads are a separate product." },
      { q: "How long does Google take to list a new website?", a: "Google says crawling can take from a few days to a few weeks. The home page often appears first. Some pages take longer, and Google does not promise to list all of them." },
      { q: "Do I have to submit every page by hand?", a: "No. The sitemap covers all your pages. Use Request indexing only for new or important ones." },
      { q: "Does being indexed mean I will rank on the first page?", a: "No. It means your page can appear. Where it appears depends on how well it answers the search, how much Google trusts the site, and how strong the other results are." },
    ],
    sources: [
      { label: "Google: ask Google to recrawl your URLs", href: "https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl" },
      { label: "Google: the Page indexing report", href: "https://support.google.com/webmasters/answer/7440203" },
      { label: "Google: spam policies for web search", href: "https://developers.google.com/search/docs/essentials/spam-policies" },
    ],
  },
];
