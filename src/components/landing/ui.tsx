export function PillButton({ label, href, small }: { label: string; href: string; small?: boolean }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`group inline-flex items-center justify-between rounded-full bg-white font-medium whitespace-nowrap transition-colors duration-300 hover:bg-ink hover:text-white ${
        small ? "h-12 gap-5 px-6 text-sm lg:h-[3.4rem] lg:gap-7 lg:pr-7 lg:text-base" : "h-14 gap-6 px-7 text-base lg:h-16 lg:gap-7 lg:pr-9 lg:text-[1.15rem]"
      }`}
    >
      <span className="size-2.5 rounded-full bg-leaf transition-transform duration-300 group-hover:scale-150" />
      {label}
    </a>
  );
}

/** Large heading whose lines slide up from behind a mask (animated in Animations.tsx). */
export function Heading({ lines, className = "", after }: { lines: string[]; className?: string; after?: React.ReactNode }) {
  return (
    <h2 data-reveal className={`display ${className}`}>
      {lines.map((line, i) => (
        <span key={line} className="block overflow-hidden pb-[0.02em]">
          <span data-line className="block">
            {line}
            {i === 0 && after}
            {i < lines.length - 1 && " "}
          </span>
        </span>
      ))}
    </h2>
  );
}
