import { projects } from "@/data/projects";
import { SectionHeading } from "../SectionHeading";
import { Reveal } from "../Reveal";
import { ProjectsFeed } from "../project/ProjectsFeed";
import { SeeMoreLink } from "../SeeMoreLink";

const PREVIEW_COUNT = 5;

export function ProjectsSection() {
  const preview = projects.slice(0, PREVIEW_COUNT);
  const hasMore = projects.length > PREVIEW_COUNT;

  return (
    <section id="projects" className="flex scroll-mt-24 flex-col gap-4">
      <Reveal>
        <SectionHeading>Projects</SectionHeading>
      </Reveal>

      <ProjectsFeed projects={preview} />

      {hasMore && (
        <Reveal delay={0.1}>
          <SeeMoreLink href="/projects" label="See all projects" />
        </Reveal>
      )}
    </section>
  );
}
