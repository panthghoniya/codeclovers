import Link from "next/link";

/** Text where [words](/address) becomes a link to one of our pages. */
export function RichText({ text }: { text: string }) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return link ? <Link key={i} href={link[2]} className="font-medium underline underline-offset-4">{link[1]}</Link> : part;
  });
}

/** Scrolls sideways on small screens instead of squeezing the columns. */
export function Table({ head, rows, label }: { head: string[]; rows: string[][]; label: string }) {
  return (
    <div role="region" aria-label={label} tabIndex={0} className="mt-6 overflow-x-auto rounded-[1.6rem] bg-white lg:rounded-[2rem]">
      <table className={`w-full border-collapse text-left text-base leading-snug lg:text-[1.15rem] ${head.length > 3 ? "min-w-[38rem]" : head.length > 2 ? "min-w-[30rem]" : ""}`}>
        <thead>
          <tr>{head.map((h, i) => <th key={i} scope="col" className="px-5 pt-5 pb-3 font-medium text-ink/65 lg:px-[1.8rem] lg:pt-[1.6rem]">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-t border-black/10">
              {row.map((cell, i) => i === 0
                ? <th key={i} scope="row" className="px-5 py-4 align-top font-medium lg:px-[1.8rem]">{cell}</th>
                : <td key={i} className="px-5 py-4 align-top lg:px-[1.8rem]">{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
