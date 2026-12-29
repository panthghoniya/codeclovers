/** Structured data for search engines. */
export default function JsonLd({ items }: { items: object[] }) {
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": items }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
