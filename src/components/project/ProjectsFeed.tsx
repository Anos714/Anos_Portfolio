"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { Project } from "@/data/projects";
import { ProjectDialog } from "./ProjectDialog";
import { cn } from "@/lib/utils";

const INITIAL_TAG_LIMIT = 5;

export function ProjectsFeed({
  projects,
  showFilters = false,
}: {
  projects: Project[];
  showFilters?: boolean;
}) {
  const [activeTech, setActiveTech] = useState<string>("All");
  const [showAllTags, setShowAllTags] = useState(false);
  const [hoveredTitle, setHoveredTitle] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const techCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const project of projects) {
      for (const tech of project.tech) {
        map.set(tech, (map.get(tech) ?? 0) + 1);
      }
    }
    return [...map.entries()].sort(
      (a, b) => b[1] - a[1] || a[0].localeCompare(b[0]),
    );
  }, [projects]);

  const hiddenCount = Math.max(0, techCounts.length - INITIAL_TAG_LIMIT);
  const visibleTags = showAllTags
    ? techCounts
    : techCounts.slice(0, INITIAL_TAG_LIMIT);

  const filtered = useMemo(() => {
    if (!showFilters || activeTech === "All") return projects;
    return projects.filter((p) => p.tech.includes(activeTech));
  }, [activeTech, projects, showFilters]);

  return (
    <div className="flex flex-col gap-8">
      {showFilters && (
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTech("All")}
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
              activeTech === "All"
                ? "border-foreground bg-foreground text-background"
                : "border-neutral-200 bg-neutral-100/80 text-foreground/70 hover:border-neutral-300 hover:text-foreground dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-700",
            )}
          >
            <span>All</span>
            <span
              className={cn(
                "rounded-full px-1.5 py-0.5 font-mono text-[10px] leading-none tabular-nums",
                activeTech === "All"
                  ? "bg-background/15 text-background"
                  : "bg-neutral-200/80 text-foreground/60 dark:bg-neutral-800 dark:text-foreground/55",
              )}
            >
              {projects.length}
            </span>
          </button>

          {visibleTags.map(([label, count]) => {
            const isActive = activeTech === label;
            return (
              <button
                key={label}
                type="button"
                onClick={() => setActiveTech(label)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
                  isActive
                    ? "border-foreground bg-foreground text-background"
                    : "border-neutral-200 bg-neutral-100/80 text-foreground/70 hover:border-neutral-300 hover:text-foreground dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-700",
                )}
              >
                <span>{label}</span>
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 font-mono text-[10px] leading-none tabular-nums",
                    isActive
                      ? "bg-background/15 text-background"
                      : "bg-neutral-200/80 text-foreground/60 dark:bg-neutral-800 dark:text-foreground/55",
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}

          {hiddenCount > 0 && (
            <button
              type="button"
              onClick={() => setShowAllTags((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-neutral-100/80 px-3.5 py-1.5 text-sm font-medium text-foreground/70 transition-colors hover:border-neutral-300 hover:text-foreground dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-700"
            >
              {showAllTags ? "Show less" : `${hiddenCount} Show all`}
            </button>
          )}
        </div>
      )}

      {filtered.length === 0 ? (
        <p className="text-sm text-foreground/50">
          No projects found using “{activeTech}”.
        </p>
      ) : (
        <div
          className="relative flex flex-col divide-y divide-neutral-200/70 dark:divide-neutral-800/70"
          onMouseLeave={() => setHoveredTitle(null)}
        >
          {filtered.map((project) => {
            const isHovered = hoveredTitle === project.title;
            const isDimmed = hoveredTitle !== null && !isHovered;

            return (
              <div
                key={project.title}
                className={cn(
                  "relative py-6 first:pt-2 transition-all duration-200",
                  isDimmed && "opacity-35 blur-[1.5px]",
                )}
              >
                <button
                  type="button"
                  onClick={() => {
                    setHoveredTitle(null);
                    setSelectedProject(project);
                  }}
                  onMouseEnter={() => setHoveredTitle(project.title)}
                  onFocus={() => setHoveredTitle(project.title)}
                  onBlur={() => setHoveredTitle(null)}
                  className="group flex w-full flex-col gap-3 text-left sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                >
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-semibold leading-snug tracking-tight text-foreground transition-colors group-hover:text-foreground/85 sm:text-[19px]">
                        {project.title}
                      </h3>
                      <span className="font-mono text-xs font-light text-foreground/45">
                        {project.year}
                      </span>
                      {project.badge && (
                        <span className="rounded-full bg-amber-400/20 px-2 py-0.5 font-mono text-[10px] font-medium text-amber-700 dark:bg-amber-400/15 dark:text-amber-300">
                          {project.badge}
                        </span>
                      )}
                    </div>

                    <p className="line-clamp-2 text-sm leading-relaxed text-foreground/55">
                      {project.description[0]}
                    </p>

                    <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                      {project.tech.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-neutral-200/70 bg-neutral-100 px-2 py-0.5 text-[11px] font-medium text-foreground/70 dark:border-neutral-700/70 dark:bg-neutral-800/90 dark:text-foreground/75"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.tech.length > 4 && (
                        <span className="px-1 font-mono text-[10px] text-foreground/40">
                          +{project.tech.length - 4}
                        </span>
                      )}
                    </div>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-foreground/60 transition-all group-hover:translate-x-0.5 group-hover:text-foreground">
                    View details
                    <span aria-hidden="true">→</span>
                  </span>
                </button>

                {/* Floating cover preview card on hover (desktop) */}
                <AnimatePresence>
                  {isHovered && project.image && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.96 }}
                      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                      className="pointer-events-none absolute left-1/2 top-[calc(100%-0.25rem)] z-30 hidden w-[320px] -translate-x-1/3 overflow-hidden rounded-xl border border-neutral-200/90 bg-white shadow-2xl shadow-black/30 dark:border-neutral-700/80 dark:bg-neutral-900 sm:block"
                    >
                      <div className="relative aspect-[16/9] w-full">
                        <Image
                          src={project.image}
                          alt={`${project.title} preview`}
                          fill
                          unoptimized
                          sizes="320px"
                          className="object-cover object-top"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      )}

      {selectedProject && (
        <ProjectDialog
          project={selectedProject}
          open={Boolean(selectedProject)}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  );
}
