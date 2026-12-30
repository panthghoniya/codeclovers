// A plain summary of the site for AI tools that look for /llms.txt. Google Search does not use it.
import { posts } from "@/blog-content";
import { cases, services } from "@/pages-content";
import { organization, site } from "@/seo";

export const dynamic = "force-static";

export function GET() {
  const text = `# Code Clover

> ${organization.description} Based in Gujarat, India.

Contact: ${organization.email}, ${organization.telephone}

Full text of every page: ${site}/llms-full.txt

## Services
${services.list.map((s) => `- [${s.name}](${site}/services${s.page ? `/${s.page}` : ""}): ${s.text}`).join("\n")}

## Work
${cases.map((c) => `- [${c.name}](${site}/project/${c.id}): ${c.text}`).join("\n")}

## Guides
${posts.map((p) => `- [${p.title}](${site}/blog/${p.slug}): ${p.answer ?? p.summary}`).join("\n")}
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
