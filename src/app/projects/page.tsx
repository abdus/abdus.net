import { Metadata } from "next";
import Container from "@/components/container";
import { PageTitle } from "@/components/page-title";
import { ProjectIndex, ProjectShowcase } from "@/components/project-list";
import { CurrentProject } from "@/components/current-project";
import {
  currentProjects,
  earlyProjects,
  projectsByYear,
  showcaseProjects,
} from "@/data/projects";
import { getStars } from "@/lib/github";

export const metadata: Metadata = {
  title: "Projects",
  description: "Things I've built, newest first.",
};

export default async function ProjectsPage() {
  const stars = await getStars();
  const now = currentProjects();
  const favourites = showcaseProjects();
  const early = earlyProjects();

  return (
    <main>
      <PageTitle
        title="Projects"
        lede="Things I've built. Most started as a way to learn something; a few turned into things I use every day."
      />
      <Container>
        {now[0] && (
          <div className="mb-24">
            <CurrentProject project={now[0]} />
          </div>
        )}

        {favourites.length > 0 && (
          <section aria-labelledby="favourites" className="mb-28">
            <h2 id="favourites" className="display mb-6 text-[30px] leading-none">
              A few favourites
            </h2>
            <ul className="space-y-6">
              {favourites.map((p) => (
                <ProjectShowcase key={p.title} project={p} stars={stars} />
              ))}
            </ul>
          </section>
        )}

        <h2 className="display mb-8 text-[30px] leading-none">Everything else</h2>
        <div className="space-y-12">
          {projectsByYear().map(([year, items]) => (
            <section key={year} aria-label={String(year)}>
              <h3 className="mb-3 font-mono text-[14px] font-bold tabular-nums text-fg-2">{year}</h3>
              <ProjectIndex projects={items} stars={stars} />
            </section>
          ))}
        </div>

        {early.length > 0 && (
          <details className="group mt-20">
            <summary className="flex cursor-pointer list-none items-baseline justify-between border-b-2 border-ink pb-4 [&::-webkit-details-marker]:hidden">
              <span className="display text-[24px] leading-none">
                Earlier projects <span className="font-mono text-[14px] font-bold text-fg-3">· {early.length}</span>
              </span>
              <span className="nb-btn bg-pop-blue py-1 text-[13px]">
                <span className="group-open:hidden">Show</span>
                <span className="hidden group-open:inline">Hide</span>
              </span>
            </summary>
            <p className="mb-5 mt-5 text-[15px] leading-relaxed text-fg-2">
              Where it started: small things I built while learning HTML, CSS
              and JavaScript, mostly in 2018.
            </p>
            <ProjectIndex projects={early} stars={stars} />
          </details>
        )}
      </Container>
    </main>
  );
}
