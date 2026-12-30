// News feed of the guides, for readers and tools that follow new posts.
import { posts } from "@/blog-content";
import { site } from "@/seo";

export const dynamic = "force-static";

const safe = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function GET() {
  const items = posts.map((p) => {
    const url = `${site}/blog/${p.slug}`;
    return `<item><title>${safe(p.title)}</title><link>${url}</link><guid>${url}</guid><pubDate>${new Date(p.date).toUTCString()}</pubDate><category>${safe(p.topic)}</category><description>${safe(p.summary)}</description></item>`;
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>Code Clover guides</title><link>${site}/blog</link><description>Practical guides about websites and online stores.</description><language>en-IN</language>
<atom:link href="${site}/feed.xml" rel="self" type="application/rss+xml"/>
${items.join("\n")}
</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
