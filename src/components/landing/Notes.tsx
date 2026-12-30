import { RichText } from "./ArticleParts";
import { Heading } from "./ui";

export type NotesText = { title: string[]; items: { name: string; text: string }[] };

/** A heading on the left and short explained points on the right. */
export default function Notes({ title, items, className = "" }: NotesText & { className?: string }) {
  return (
    <section className={`px-5 py-20 lg:grid lg:grid-cols-[1fr_44rem] lg:gap-[4rem] lg:px-[5.4vw] lg:py-[8rem] ${className}`}>
      <div><Heading lines={title} className="max-lg:text-[10.4vw] lg:sticky lg:top-[8.5rem] lg:text-[5rem]" /></div>
      <ul className="mt-10 lg:mt-0">
        {items.map((item) => (
          <li key={item.name} data-fade className="border-t border-black/15 py-7 last:pb-0 lg:py-[2.2rem]">
            <h3 className="text-2xl leading-tight font-medium tracking-tight lg:text-[2.1rem]">{item.name}</h3>
            <p className="mt-3 text-base leading-[1.6] font-medium lg:mt-[1rem] lg:text-[1.2rem]"><RichText text={item.text} /></p>
          </li>
        ))}
      </ul>
    </section>
  );
}
