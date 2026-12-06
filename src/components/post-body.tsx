import { cn } from "@/lib/utils";
import { SyntaxHighlight } from "./syntax-highlight";
import { ImageZoom } from "./image-zoom";

type Props = { content: string };

export function PostBody({ content }: Props) {
  return (
    <>
      <div
        className={cn(
          "post-body prose prose-site max-w-none",
          "text-[18px] leading-[1.8] tracking-[-0.003em]",
          "prose-headings:font-display prose-headings:font-bold prose-headings:tracking-[-0.03em]",
          "prose-h2:mt-20 prose-h2:text-[32px] prose-h3:mt-14 prose-h3:text-[24px] prose-h4:text-[19px]",
          "prose-p:my-6",
          "prose-a:font-semibold prose-a:underline prose-a:decoration-pop prose-a:decoration-[3px] prose-a:underline-offset-4 hover:prose-a:bg-pop hover:prose-a:text-[#111]",
          "prose-strong:font-bold",
          "prose-code:rounded-sm prose-code:border-2 prose-code:border-ink prose-code:bg-pop/30 prose-code:px-1 prose-code:py-px prose-code:text-[0.85em] prose-code:font-medium",
          "prose-pre:my-8",
          "prose-img:rounded-lg prose-img:mx-auto prose-img:border-2 prose-img:border-ink prose-img:shadow-nb",
          "prose-blockquote:rounded-lg prose-blockquote:border-2 prose-blockquote:border-l-[6px] prose-blockquote:bg-surface prose-blockquote:px-6 prose-blockquote:py-1 prose-blockquote:font-medium prose-blockquote:not-italic prose-blockquote:text-[19px] prose-blockquote:text-fg prose-blockquote:shadow-nb",
          "prose-li:my-2 prose-hr:my-16 prose-hr:border-t-2 prose-li:marker:font-bold",
          "prose-th:font-bold prose-thead:border-b-2"
        )}
        dangerouslySetInnerHTML={{ __html: content }}
      />
      <SyntaxHighlight />
      <ImageZoom />
    </>
  );
}
