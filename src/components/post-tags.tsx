import Link from "next/link";

export function PostTags({ tags }: { tags?: string[] }) {
  if (!tags?.length) return null;
  return (
    <ul className="flex flex-wrap gap-2.5 text-[13px]" aria-label="Topics">
      {tags.map((tag) => (
        <li key={tag}>
          <Link
            href={`/tags/${encodeURIComponent(tag)}`}
            className="nb-press inline-flex min-h-9 items-center rounded-md border-2 border-ink bg-surface px-2.5 font-mono font-bold text-fg shadow-nb-sm hover:bg-pop-blue hover:text-[#111]"
          >
            #{tag}
          </Link>
        </li>
      ))}
    </ul>
  );
}
