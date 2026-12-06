import Link from "next/link";
import Container from "@/components/container";
import { NowCard } from "@/components/now-card";
import { Avatar } from "@/components/avatar";
import { PostList } from "@/components/post-list";
import { ProjectIndex } from "@/components/project-list";
import { Reveal } from "@/components/reveal";
import { SectionLabel } from "@/components/section-label";
import { Work } from "@/components/work";
import { authorLine } from "@/components/testimonial-card";
import testimonialData from "@/data/testimonials.json";
import { featuredProjects } from "@/data/projects";
import { getAllWriting } from "@/lib/api";
import { SITE } from "@/lib/constants";

// Two founders who saw my work up close: the most weight, and the most specific.
const QUOTED = ["Andrei Neagoie", "Aquibur Rahman"];

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function Home() {
  const writing = getAllWriting().slice(0, 5);
  const projects = featuredProjects();
  const quotes = QUOTED.flatMap((name) => {
    const t = testimonialData.testimonials.find((t) => t.author.name === name);
    return t ? [t] : [];
  });

  return (
    <main>
      <Container>
        {/* A hello, in my own words. */}
        <section className="pb-20 pt-12 sm:pb-24 sm:pt-20">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/me.webp"
            alt="Abdus Azad"
            width={88}
            height={88}
            className="size-[96px] -rotate-3 rounded-lg border-2 border-ink bg-pop object-cover shadow-nb animate-in fade-in zoom-in-95 duration-700"
          />

          <h1 className="display mt-9 text-[48px] leading-[1.02] animate-in fade-in slide-in-from-bottom-1 fill-mode-both delay-100 duration-700 sm:text-[64px]">
            Hi, I&apos;m{" "}
            <span className="inline-block rotate-[-1.5deg] rounded-md border-2 border-ink bg-pop px-2 text-[#111] shadow-nb">
              Abdus.
            </span>
          </h1>

          <div className="mt-9 animate-in fade-in fill-mode-both delay-150 duration-700">
            <NowCard />
          </div>

          <div className="mt-9 space-y-5 text-[18px] font-medium leading-[1.7] text-fg-2 animate-in fade-in fill-mode-both delay-200 duration-700 sm:text-[19px]">
            <p>
              I&apos;m a software engineer at{" "}
              <Link href="https://neosapien.ai" className="link" {...external}>
                NeoSapien
              </Link>
              , where we make Neo 1: a pendant that listens through your day
              and turns your conversations into memories you can search. I
              joined to build the app, and now look after everything it runs
              on.
            </p>
            <p>
              Most of what I write here comes out of that work, along with
              the things I make on the side. Outside work, I travel and go
              trekking whenever I can.
            </p>
            {/* The other side of me, given room to breathe. */}
            <figure className="!mt-8 pb-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/now/coast-sunset.webp"
                alt="Me on a rocky beach at sunset, photographing the sky as waves break on the rocks"
                width={1800}
                height={1125}
                className="aspect-[16/10] w-full rounded-lg border-2 border-ink object-cover shadow-nb"
              />
              <figcaption className="mt-4 font-mono text-[12px] text-fg-3">
                Sunset on the coast, on a ride in September.{" "}
                <Link href="/now" className="link">
                  More from the ride →
                </Link>
              </figcaption>
            </figure>
            <p>
              The best way to reach me is{" "}
              <Link href={`mailto:${SITE.email}`} className="link">
                email
              </Link>
              . I&apos;m also on{" "}
              <Link href={SITE.github} className="link" {...external}>
                GitHub
              </Link>{" "}
              and{" "}
              <Link href={SITE.linkedin} className="link" {...external}>
                LinkedIn
              </Link>
              , and my{" "}
              <Link href={SITE.resume} className="link">
                résumé
              </Link>{" "}
              is here if you need it.
            </p>
          </div>

        </section>

        <div className="space-y-24 sm:space-y-28">
          <Reveal as="section">
            <div id="work" className="scroll-mt-8">
              <Work />
            </div>
          </Reveal>

          <Reveal as="section">
            <SectionLabel href="/posts" link="All writing">Recent writing</SectionLabel>
            <PostList posts={writing} />
          </Reveal>

          <Reveal as="section">
            <SectionLabel href="/projects" link="All projects">Things I&apos;ve made</SectionLabel>
            <ProjectIndex projects={projects} />
          </Reveal>

          <Reveal as="section">
            <SectionLabel href="/testimonials" link="More">What people say</SectionLabel>
            <div className="space-y-5">
              {quotes.map((t, i) => (
                <figure key={t.author.name} className={i % 2 ? "on-pop nb-frame bg-pop-blue p-5 sm:p-6" : "on-pop nb-frame bg-pop-pink p-5 sm:p-6"}>
                  <blockquote
                    className="text-[18px] font-medium leading-[1.55] text-fg-2 [&_strong]:font-bold [&_strong]:text-fg"
                    dangerouslySetInnerHTML={{ __html: `“${t.summary}”` }}
                  />
                  <figcaption className="mt-4 flex items-center gap-3 text-[14px] leading-tight">
                    <Avatar name={t.author.name} src={t.author.avatar} className="size-8 text-[32px]" />
                    <span>
                      <span className="block font-bold text-fg">{t.author.name}</span>
                      <span className="block text-fg-3">{authorLine(t.author)}</span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </main>
  );
}
