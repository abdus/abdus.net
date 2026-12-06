import Link from "next/link";
import { Post } from "@/interfaces/post";
import { hrefFor } from "@/lib/api";
import DateFormatter from "./date-formatter";

type Props = {
  posts: Post[];
  /** Group under year labels (archive) or a flat list (home). */
  groupByYear?: boolean;
};

export function PostList({ posts, groupByYear = false }: Props) {
  if (!groupByYear) {
    return (
      <ul className="focus-list">
        {posts.map((post) => (
          <PostRow key={`${post.archetype}-${post.slug}`} post={post} />
        ))}
      </ul>
    );
  }

  const years = new Map<number, Post[]>();
  for (const post of posts) {
    const year = new Date(post.date).getFullYear();
    years.set(year, [...(years.get(year) || []), post]);
  }

  return (
    <div className="space-y-16">
      {[...years.entries()].map(([year, items]) => (
        <section key={year} aria-label={String(year)}>
          <h2 className="display mb-4 text-[28px] leading-none tabular-nums">{year}</h2>
          <ul className="focus-list">
            {items.map((post) => (
              <PostRow key={`${post.archetype}-${post.slug}`} post={post} dateFormat="MMM d" />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

function PostRow({ post, dateFormat = "MMM yyyy" }: { post: Post; dateFormat?: string }) {
  return (
    <li>
      <Link
        href={hrefFor(post)}
        className="flex items-baseline gap-6 px-4 py-4 sm:px-5"
      >
        <span className="min-w-0 flex-1 text-[17px] font-bold leading-snug tracking-[-0.015em] text-fg sm:text-[18px]">
          {post.title}
          {post.archetype === "note" && (
            <span className="nb-chip ml-2 bg-pop-blue align-[2px] text-[10px]">note</span>
          )}
        </span>
        <DateFormatter
          dateString={post.date}
          format={dateFormat}
          className="shrink-0 font-mono text-[12px] tabular-nums text-fg-3"
        />
      </Link>
    </li>
  );
}
