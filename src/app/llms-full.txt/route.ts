// The full text of the site in one plain file for AI tools, at /llms-full.txt.
import { posts, type Post } from "@/blog-content";
import { about, cases, contact, services } from "@/pages-content";
import { organization, site } from "@/seo";
import { servicePages } from "@/service-pages";
import { projects } from "@/work-content";

export const dynamic = "force-static";

const list = (items: string[]) => items.map((i) => `- ${i}`).join("\n");
const notes = (items: { name: string; text: string }[]) => items.map((i) => `### ${i.name}\n\n${i.text}`).join("\n\n");
const questions = (faqs: { q: string; a: string }[]) => faqs.map((f) => `**${f.q}**\n${f.a}`).join("\n\n");
const table = ({ head, rows }: { head: string[]; rows: string[][] }) =>
  [head, head.map(() => "---"), ...rows].map((r) => `| ${r.join(" | ")} |`).join("\n");

const guide = (p: Post) => [
  `## ${p.title}`,
  `Address: ${site}/blog/${p.slug}\nPublished: ${p.date}${p.checked ? `\nPrices checked: ${p.checked}` : ""}`,
  p.answer ?? p.summary,
  ...p.sections.flatMap((s) => [`### ${s.heading}`, ...s.text, s.table && table(s.table), s.list && list(s.list), ...(s.after ?? [])]),
  p.faqs && `### Common questions\n\n${questions(p.faqs)}`,
  p.sources && `Sources:\n${list(p.sources.map((s) => `[${s.label}](${s.href})`))}`,
].filter(Boolean).join("\n\n").replaceAll("](/", `](${site}/`);

export function GET() {
  const text = [
    `# Code Clover\n\n> ${organization.description} Based in Gujarat, India.`,
    `Website: ${site}\nEmail: ${contact.email}\nSales: ${contact.inboxes[1].email}\nPhone and WhatsApp: ${contact.phone}`,
    `# About\n\n${about.text}\n\n${about.statement}\n\nPartners:\n${list(about.partners.map((p) => `${p.name}, ${p.role}, ${p.email}`))}\n\n${notes(about.notes.items)}`,
    `# Services\n\n${services.text}\n\n${list(services.list.map((s) => `${s.name}: ${s.text}`))}\n\n## How we work\n\n${list(services.steps.map((s) => `${s.name}: ${s.text}`))}\n\n## Common questions\n\n${questions(services.faqs)}`,
    ...servicePages.map((s) => [`## ${s.title}`, `Address: ${site}/services/${s.slug}`, s.answer, list(s.includes.map((i) => `${i.name}: ${i.text}`)), s.tableText, table(s.table), notes(s.points.items), questions(s.faqs)].join("\n\n").replaceAll("](/", `](${site}/`)),
    `# Work\n\n${list(projects.map((p) => `[${p.name}](${p.url}): ${p.text}`))}`,
    ...cases.map((c) => `## ${c.name}\n\nAddress: ${site}/project/${c.id}\n\n${c.text}\n\nBuilt with: ${c.tech.join(", ")}\n\n${notes(c.notes.items)}`),
    "# Guides",
    ...posts.map(guide),
  ].join("\n\n");
  return new Response(`${text}\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
