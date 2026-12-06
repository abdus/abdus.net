import Link from "next/link";
import { SITE } from "@/lib/constants";

const links = [
  { href: "/now", label: "Now" },
  { href: SITE.github, label: "GitHub" },
  { href: SITE.linkedin, label: "LinkedIn" },
  { href: SITE.resume, label: "Résumé" },
  { href: "/feed.xml", label: "RSS" },
];

export function Footer() {
  return (
    <footer className="mt-32 border-t-2 border-ink bg-surface pb-14 pt-12 text-center">
      <div className="mx-auto max-w-[42rem] px-6">
        <ul className="flex flex-wrap justify-center gap-2.5 text-[13px] font-bold">
          {links.map(({ href, label }) => (
            <li key={label}>
              <Link
                href={href}
                className="nb-press inline-flex min-h-10 items-center rounded-md border-2 border-ink bg-bg px-3 text-fg shadow-nb-sm hover:bg-pop hover:text-[#111]"
                {...(href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 font-mono text-[12px] uppercase tracking-[0.08em] text-fg-3">
          © {new Date().getFullYear()} {SITE.name}
        </p>
      </div>
    </footer>
  );
}

export default Footer;
