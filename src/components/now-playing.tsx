"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface NowPlayingData {
  album: string;
  albumImageUrl: string;
  artist: string;
  isPlaying: boolean;
  songUrl: string;
  title: string;
}

/** Equaliser bars: the "something is playing" signal. */
function Bars() {
  return (
    <span className="flex h-3 items-end gap-[2px]" aria-hidden>
      {[0, 0.2, 0.4].map((delay) => (
        <span
          key={delay}
          className="h-full w-[3px] origin-bottom animate-eq-bar bg-fg"
          style={{ animationDelay: `${delay}s` }}
        />
      ))}
    </span>
  );
}

/**
 * Appears only while something is playing on Spotify.
 * Refreshes every 30s and when the tab regains focus.
 * `pill` stands alone; `line` sits inside the home page "Now" card.
 */
export default function NowPlaying({
  className,
  variant = "pill",
  fallback = null,
}: {
  className?: string;
  variant?: "pill" | "line";
  /** Shown when nothing is playing. */
  fallback?: React.ReactNode;
}) {
  const [data, setData] = useState<NowPlayingData | null>(null);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const res = await fetch("/api/now-playing");
        const json = await res.json();
        if (!cancelled) setData(json);
      } catch {
        /* Spotify is a nicety; fail silently. */
      }
    };

    load();
    const interval = setInterval(load, 30_000);
    window.addEventListener("focus", load);
    return () => {
      cancelled = true;
      clearInterval(interval);
      window.removeEventListener("focus", load);
    };
  }, []);

  if (!data?.isPlaying) return <>{fallback}</>;

  // Inside the Now card the whole card leads to the current project;
  // only the song title links to Spotify (it sits above the card's stretched link).
  if (variant === "line") {
    return (
      <p
        className={cn(
          "pointer-events-none flex min-w-0 items-center gap-3 text-[14px] animate-in fade-in duration-500",
          className
        )}
      >
        <span className="grid w-8 shrink-0 place-items-center">
          <Bars />
        </span>
        <span className="min-w-0 truncate text-fg-2">
          <span className="text-fg-3">Listening to </span>
          <a
            href={data.songUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pointer-events-auto relative z-10 font-bold text-fg underline decoration-pop-pink decoration-[3px] underline-offset-[3px] hover:bg-pop-pink hover:text-[#111]"
          >
            {data.title}
          </a>
          {data.artist && <span className="text-fg-3"> · {data.artist}</span>}
        </span>
      </p>
    );
  }

  return (
    <a
      href={data.songUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "nb-press group inline-flex max-w-full items-center gap-3 rounded-md border-2 border-ink bg-surface shadow-nb-sm",
        "py-1.5 pl-1.5 pr-4 text-[13px] font-medium",
        className
      )}
    >
      {data.albumImageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={data.albumImageUrl}
          alt=""
          width={28}
          height={28}
          className="size-7 shrink-0 rounded-sm border-2 border-ink object-cover"
        />
      ) : (
        <span className="size-7 shrink-0 rounded-sm border-2 border-ink bg-pop-pink" aria-hidden />
      )}
      <Bars />
      <span className="min-w-0 truncate text-fg-2">
        <span className="sr-only">Now playing: </span>
        <span className="text-fg">{data.title}</span>
        {data.artist && <span className="text-fg-3"> · {data.artist}</span>}
      </span>
    </a>
  );
}
