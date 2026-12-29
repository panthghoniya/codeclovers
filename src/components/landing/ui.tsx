/** The logo mark: a four-leaf clover whose stem is the slash of </>. Files for other uses are in public/logo. */
export function LogoMark({ className }: { className?: string }) {
  const leaf = "M0 0C-9 -15 -41 -26 -41 -54C-41 -71 -28 -80 -16.5 -80C-8 -80 -2.5 -76 0 -69C2.5 -76 8 -80 16.5 -80C28 -80 41 -71 41 -54C41 -26 9 -15 0 0Z";
  return (
    <svg aria-hidden viewBox="-4 -2 168 190" className={className}>
      <g transform="translate(80 80)">
        <g fill="#94e88c">
          {[45, 135, 225, 315].map((r) => <path key={r} transform={`rotate(${r}) translate(0 -6)`} d={leaf} />)}
          <path d="M-66 -14Q-69 0 -66 14H66Q69 0 66 -14ZM-9 -32V60Q0 54 9 60V-32Z" />
        </g>
        <path d="M-26 -23L-49 0L-26 23M28 -23L51 0L28 23M9 -27L-22 98" fill="none" stroke="#0b0b0b" strokeWidth="14.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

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
