import { Navbar } from "@/components/Navbar";
import { DottedDivider } from "@/components/DottedDivider";
import { Reveal } from "@/components/Reveal";
import { ProjectsFeed } from "@/components/project/ProjectsFeed";
import { projects } from "@/data/projects";
import { SeeMoreLink } from "@/components/SeeMoreLink";
import { DottedLink } from "@/components/DottedLink";
import { Footer } from "@/components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "AI-powered SaaS and full-stack projects by Rahul Sain — RoastMyTube, Waku, stackit, CodeVault, Xcel, Inkwell, Konnect, ThePerfectResume, SmartBillr, kilosmith, Vigil, and Soso, built with React, Next.js, Go, TypeScript, PostgreSQL, and Gemini AI.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main>
        <div className="mx-auto max-w-2xl px-4 pb-16 pt-8">
          <Reveal>
            <header className="mb-8 space-y-2">
              <h1 className="font-mono text-sm font-light uppercase tracking-wide text-foreground/40">
                Projects
              </h1>
              <p className="text-base text-foreground/55">
                AI-powered SaaS, developer tools, and full-stack apps built end
                to end.
              </p>
            </header>
          </Reveal>

          <ProjectsFeed projects={projects} showFilters />

          <div className="my-12 w-full shrink-0">
            <DottedDivider />
          </div>

          <Reveal>
            <SeeMoreLink href="/tools" label="Developer tools & OSS work" />
          </Reveal>

          <div className="my-10 w-full shrink-0">
            <DottedDivider />
          </div>

          <Reveal>
            <p className="text-sm text-foreground/50">
              <DottedLink href="/">← Back home</DottedLink>
            </p>
          </Reveal>
        </div>
      </main>
      <Footer />
    </>
  );
}
