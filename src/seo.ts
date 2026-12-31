// Everything search engines and link previews need. "site" is the main address of the website.
import type { Metadata } from "next";

export const site = "https://www.codeclovers.in";

/**
 * Google Search Console code. Paste only the "content" value of the HTML tag Google gives you,
 * for example "abc123". The tag appears on every page once this is filled in.
 */
export const googleVerification = "";

type Page = { title: string; description: string; path: string; article?: { date: string; updated?: string } };

/** Title, description, canonical address and social preview for one page. */
export function seo({ title, description, path, article }: Page): Metadata {
  const image = { url: "/og.png", width: 1200, height: 630, alt: "Code Clover: websites and Shopify stores" };
  const shared = { title, description, url: path, siteName: "Code Clover", locale: "en_IN", images: [image] };
  return {
    title,
    description,
    alternates: { canonical: path, types: { "application/rss+xml": [{ url: "/feed.xml", title: "Code Clover guides" }] } },
    // Lets search engines show long snippets and large pictures.
    robots: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 },
    openGraph: article ? { ...shared, type: "article", publishedTime: article.date, modifiedTime: article.updated ?? article.date } : { ...shared, type: "website" },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

export const organization = {
  "@type": "ProfessionalService",
  "@id": `${site}/#organization`,
  name: "Code Clover",
  url: site,
  logo: `${site}/logo/app-icon.png`,
  image: `${site}/og.png`,
  description: "Code Clover designs and builds fast websites, Shopify stores and custom ERP software for growing businesses.",
  email: "info@codeclovers.in",
  telephone: "+918460342303",
  contactPoint: [
    { "@type": "ContactPoint", contactType: "customer service", email: "info@codeclovers.in", telephone: "+918460342303" },
    { "@type": "ContactPoint", contactType: "sales", email: "sales@codeclovers.in", telephone: "+918460342303" },
  ],
  address: { "@type": "PostalAddress", addressRegion: "Gujarat", addressCountry: "IN" },
  areaServed: { "@type": "Country", name: "India" },
  knowsAbout: ["Website development", "Shopify stores", "Custom ERP software", "Website redesign", "Website speed", "SEO", "Next.js"],
};

/** Refers to the full company details on the home page. */
export const company = { "@type": "ProfessionalService", "@id": organization["@id"], name: organization.name, url: site };

/** Describes what kind of page this is. */
export const webPage = (type: "AboutPage" | "CollectionPage" | "ContactPage" | "WebPage", name: string, path: string, more: object = {}) => ({
  "@type": type, "@id": `${site + path}#page`, name, url: site + path, inLanguage: "en", isPartOf: { "@id": `${site}/#website` }, about: company, ...more,
});

/** An ordered list of links, such as all guides. */
export const itemList = (items: { name: string; url: string }[]) => ({
  "@type": "ItemList", numberOfItems: items.length,
  itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, ...item })),
});

export const faqPage = (faqs: { q: string; a: string }[]) => ({
  "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

/** Trail shown in search results, such as Blog > Post name. */
export const breadcrumbs = (trail: [name: string, path: string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: trail.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: site + path })),
});
