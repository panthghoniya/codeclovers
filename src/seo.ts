// Everything search engines and link previews need. Change "site" when you move to your own domain.
import type { Metadata } from "next";

export const site = "https://codeclovers.vercel.app";

type Page = { title: string; description: string; path: string; article?: { date: string } };

/** Title, description, canonical address and social preview for one page. */
export function seo({ title, description, path, article }: Page): Metadata {
  const image = { url: "/og.png", width: 1200, height: 630, alt: "Code Clover: websites and Shopify stores" };
  const shared = { title, description, url: path, siteName: "Code Clover", locale: "en_IN", images: [image] };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: article ? { ...shared, type: "article", publishedTime: article.date } : { ...shared, type: "website" },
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
  description: "Code Clover designs and builds fast websites and Shopify stores for growing businesses.",
  email: "foundrs.codeclover@gmail.com",
  telephone: "+918460342303",
  address: { "@type": "PostalAddress", addressRegion: "Gujarat", addressCountry: "IN" },
  areaServed: { "@type": "Country", name: "India" },
  knowsAbout: ["Website development", "Shopify stores", "Website redesign", "Website speed", "SEO", "Next.js"],
};

/** Trail shown in search results, such as Blog > Post name. */
export const breadcrumbs = (trail: [name: string, path: string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: trail.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: site + path })),
});
