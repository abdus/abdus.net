import { Avatar } from "./avatar";

type Author = {
  name: string;
  avatar: string;
  organization: string;
  country: string;
  job_title: string[];
};

type TestimonialProps = {
  recommendation: string;
  summary: string;
  author: Author;
};

export function authorLine(author: Author) {
  const role = author.job_title.length > 0 ? `${author.job_title.join(", ")}, ` : "";
  return `${role}${author.organization}`;
}

export function Testimonial({ recommendation, summary, author }: TestimonialProps) {
  return (
    <figure className="nb-box p-6 sm:p-8">
      <blockquote
        className="text-[19px] font-medium leading-[1.5] text-fg-2 sm:text-[21px] [&_strong]:bg-pop/60 [&_strong]:font-bold [&_strong]:text-fg dark:[&_strong]:bg-pop/25"
        dangerouslySetInnerHTML={{ __html: `“${summary}”` }}
      />
      <figcaption className="mt-6 flex items-center gap-3">
        <Avatar name={author.name} src={author.avatar} className="size-10 text-[40px]" />
        <span className="text-[14px] leading-tight">
          <span className="block font-bold text-fg">{author.name}</span>
          <span className="block text-fg-3">
            {authorLine(author)} · {author.country}
          </span>
        </span>
      </figcaption>

      <details className="group mt-5">
        <summary className="nb-btn w-fit cursor-pointer list-none bg-pop-blue py-1.5 text-[13px] [&::-webkit-details-marker]:hidden">
          <span className="group-open:hidden">Read in full</span>
          <span className="hidden group-open:inline">Close</span>
        </summary>
        <p className="mt-6 whitespace-pre-line text-[16px] leading-relaxed text-fg-2">
          {recommendation}
        </p>
      </details>
    </figure>
  );
}
