import Link from "next/link";

/** A stamped heading, with an optional link out. */
export function SectionLabel({ children, href, link }: { children: string; href?: string; link?: string }) {
  return (
    <div className="mb-5 flex items-center justify-between gap-4">
      <h2 className="display text-[26px] leading-none sm:text-[30px]">{children}</h2>
      {href && (
        <Link
          href={href}
          className="shrink-0 rounded-sm font-mono text-[12px] font-bold uppercase tracking-[0.06em] text-fg underline decoration-pop decoration-[3px] underline-offset-4 hover:bg-pop hover:text-[#111]"
        >
          {link} →
        </Link>
      )}
    </div>
  );
}
