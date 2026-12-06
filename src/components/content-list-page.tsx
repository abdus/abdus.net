import Link from "next/link";
import Container from "@/components/container";
import { PageTitle } from "@/components/page-title";
import { PostList } from "@/components/post-list";
import { Post } from "@/interfaces/post";
import { cn } from "@/lib/utils";

type Props = {
  posts: Post[];
  tags: { tag: string; count: number }[];
  activeTag?: string;
  eyebrow?: string;
  title: string;
  lede?: string;
};

export function ContentListPage({ posts, tags, activeTag, eyebrow, title, lede }: Props) {
  return (
    <main>
      <PageTitle eyebrow={eyebrow} title={title} lede={lede} />
      <Container>
        <PostList posts={posts} groupByYear />

        {tags.length > 0 && (
          <nav aria-label="Topics" className="mt-24">
            <h2 className="display mb-5 text-[28px] leading-none">Topics</h2>
            <ul className="flex flex-wrap gap-2.5 text-[14px]">
              {activeTag && (
                <li>
                  <Link href="/posts" className="nb-press inline-flex min-h-9 items-center rounded-md border-2 border-ink bg-pop-pink px-2.5 font-bold text-[#111] shadow-nb-sm">
                    All writing
                  </Link>
                </li>
              )}
              {tags.map(({ tag, count }) => (
                <li key={tag}>
                  <Link
                    href={`/tags/${encodeURIComponent(tag)}`}
                    aria-current={tag === activeTag ? "page" : undefined}
                    className={cn(
                      "nb-press inline-flex min-h-9 items-center rounded-md border-2 border-ink px-2.5 font-bold shadow-nb-sm",
                      tag === activeTag ? "bg-pop text-[#111]" : "bg-surface text-fg hover:bg-pop-blue hover:text-[#111]"
                    )}
                  >
                    {tag}
                    <sup className="ml-1 font-mono text-[10px] tabular-nums opacity-70">{count}</sup>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </Container>
    </main>
  );
}
