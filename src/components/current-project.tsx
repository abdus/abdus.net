import Link from "next/link";
import type { Project } from "@/data/projects";
import { ArrowUpRight } from "./icons";

/**
 * The one project I'm on right now. It stands apart through scale, the live
 * stamp, and the real app screen in a phone on a pink slab.
 */
export function CurrentProject({ project }: { project: Project }) {
  const href = project.site || project.source;

  return (
    <section
      aria-labelledby="now"
      className="grid items-center gap-12 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-12"
    >
      <div>
        <p className="flex items-center gap-2 text-[14px]">
          <span id="now" className="nb-chip gap-1.5 bg-pop-green text-[11px] shadow-nb-sm">
            <span className="relative flex size-2" aria-hidden>
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#111]/60 [animation-duration:2.4s]" />
              <span className="relative inline-flex size-2 rounded-full bg-[#111]" />
            </span>
            Working on now
          </span>
          {project.status && <span className="nb-chip bg-pop-blue text-[11px]">{project.status}</span>}
        </p>

        <h2 className="display mt-5 text-[52px] leading-none sm:text-[64px]">{project.title}</h2>
        <p className="mt-5 text-[17px] leading-[1.65] text-fg-2 sm:text-[18px]">{project.description}</p>

        {project.stats && (
          <dl className="mt-9 grid grid-cols-3 gap-2.5 sm:gap-3">
            {project.stats.map((s) => (
              <div key={s.label} className="nb-box p-3">
                <dt className="sr-only">{s.label}</dt>
                <dd className="display whitespace-nowrap text-[24px] leading-none tabular-nums sm:text-[28px]">{s.value}</dd>
                <dd className="mt-2 text-[12px] font-medium leading-snug text-fg-2 sm:text-[13px]">{s.label}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px]">
          {href && (
            <Link
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="nb-btn py-1.5 text-[14px]"
            >
              {href.replace(/^https?:\/\//, "")}
              <ArrowUpRight className="size-3.5" />
            </Link>
          )}
          <span className="font-mono text-[12px] text-fg-3">{[project.kind, project.tech].filter(Boolean).join(" · ")}</span>
        </div>
      </div>

      {project.screen && (
        <Link
          href={href || "#"}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.title}`}
          className="group relative mx-auto block w-[230px] sm:w-[220px]"
        >
          {/* A flat pink slab behind the phone, offset like a hard shadow. */}
          <span
            aria-hidden
            className="absolute inset-0 translate-x-3 translate-y-3 rounded-[42px] border-2 border-ink bg-pop-pink transition-transform duration-300 group-hover:translate-x-4 group-hover:translate-y-4"
          />
          <span className="relative block rounded-[42px] border-2 border-ink bg-[#111] p-[8px] transition-transform duration-300 ease-out group-hover:-rotate-2 motion-reduce:transform-none">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.screen}
              alt={`${project.title} showing a month of spending, by category and by day`}
              width={676}
              height={1234}
              className="block aspect-[676/1234] w-full rounded-[34px] bg-white object-cover"
            />
          </span>
        </Link>
      )}
    </section>
  );
}
