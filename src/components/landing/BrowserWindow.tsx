import Image, { type StaticImageData } from "next/image";

/** A site screenshot inside a simple browser frame. */
export default function BrowserWindow({ image, url, alt, sizes, first }: { image: StaticImageData; url: string; alt: string; sizes: string; first?: boolean }) {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-[0_1.5rem_3rem_-1rem_rgb(0_0_0/.28)] ring-1 ring-black/10 lg:rounded-[1.2rem]">
      <div className="flex h-7 items-center gap-1.5 px-3 lg:h-9 lg:gap-2 lg:px-4">
        {[0, 1, 2].map((i) => <span key={i} className="size-2 rounded-full border border-ink/70 lg:size-2.5" />)}
        <span className="ml-2 truncate text-[0.7rem] font-medium text-ink/60 lg:text-[0.85rem]">{new URL(url).hostname.replace("www.", "")}</span>
      </div>
      <Image src={image} alt={alt} sizes={sizes} {...(first ? { preload: true, fetchPriority: "high" as const } : {})} className="aspect-[16/8.6] w-full object-cover object-top" />
    </div>
  );
}
