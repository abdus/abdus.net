import Link from "next/link";
import NowPlaying from "./now-playing";
import { currentProjects } from "@/data/projects";

/**
 * A one-glance status on the home page: what I'm building, and what's playing.
 * Clicks: anywhere on the card → /now; the project name → its site; the song title → Spotify.
 */
export function NowCard() {
  const project = currentProjects()[0];
  if (!project) return null;
  const href = project.site || project.source;

  return (
    <section
      aria-label="What I'm doing now"
      className="nb-box nb-press group relative px-3.5 py-3.5 sm:px-4"
    >
      {/* The whole card leads to the /now page. Links inside sit above it. */}
      <Link href="/now" aria-label="What I'm up to now" className="absolute inset-0 rounded-lg" />

      <div className="flex items-center gap-3">
        {project.icon ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={project.icon} alt="" width={32} height={32} className="size-8 shrink-0 rounded-md border-2 border-ink" />
        ) : (
          <span className="size-8 shrink-0 rounded-md border-2 border-ink bg-pop" aria-hidden />
        )}

        <p className="pointer-events-none min-w-0 flex-1 text-[15px] leading-snug text-fg-2">
          {/* Plain inline text, so "Now" shares the sentence's baseline; the dot is centred on its x-height. */}
          <span className="nb-chip mr-2 gap-1.5 bg-pop-green align-[1px] text-[10px]">
            <span className="relative inline-flex size-1.5" aria-hidden>
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#111]/60 [animation-duration:2.4s]" />
              <span className="relative inline-flex size-1.5 rounded-full bg-[#111]" />
            </span>
            Now
          </span>
          Building{" "}
          {href ? (
            <Link
              href={href}
              {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="pointer-events-auto relative z-10 font-bold text-fg underline decoration-pop decoration-[3px] underline-offset-[3px] hover:bg-pop hover:text-[#111]"
            >
              {project.title}
            </Link>
          ) : (
            <span className="text-fg">{project.title}</span>
          )}
          {project.nowLine && <>, {project.nowLine}</>}.
        </p>

        {project.status && (
          <span className="nb-chip pointer-events-none hidden shrink-0 bg-pop-blue sm:inline-flex">
            {project.status}
          </span>
        )}
      </div>

      <NowPlaying variant="line" className="mt-2.5" />
    </section>
  );
}
