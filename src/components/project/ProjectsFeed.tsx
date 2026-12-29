"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import type { Project } from "@/data/projects";
import { ProjectDialog } from "./ProjectDialog";
import { cn, getInitials } from "@/lib/utils";

function ProjectLogo({ project }: { project: Project }) {
  if (project.logo) {
    return (
      <span className="relative grid size-8 shrink-0 place-items-center overflow-hidden rounded-lg border border-neutral-200/80 bg-neutral-50 p-1 shadow-xs dark:border-neutral-800 dark:bg-neutral-900">
        <Image
          src={project.logo}
          alt=""
          width={24}
          height={24}
          unoptimized
          className="size-full object-contain"
        />
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className="grid size-8 shrink-0 place-items-center rounded-lg border border-neutral-200/80 bg-neutral-100 font-mono text-[11px] font-medium text-foreground/65 dark:border-neutral-800 dark:bg-neutral-900 dark:text-foreground/60"
    >
      {getInitials(project.title)}
    </span>
  );
}

export function ProjectsFeed({ projects }: { projects: Project[] }) {
  const [hoveredTitle, setHoveredTitle] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const listRef = useRef<HTMLDivElement>(null);
  const rawY = useMotionValue(0);
  const previewY = useSpring(rawY, { stiffness: 260, damping: 28, mass: 0.6 });

  const hoveredProject = useMemo(
    () => projects.find((p) => p.title === hoveredTitle) ?? null,
    [projects, hoveredTitle],
  );

  const updatePreviewPosition = (clientY: number) => {
    const container = listRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const previewHalf = 85;
    const relative = clientY - rect.top - previewHalf;
    const maxY = Math.max(0, rect.height - previewHalf * 2);
    rawY.set(Math.min(maxY, Math.max(0, relative)));
  };

  return (
    <>
      <div
        ref={listRef}
        className="relative flex flex-col divide-y divide-neutral-200/70 dark:divide-neutral-800/70"
        onMouseMove={(e) => updatePreviewPosition(e.clientY)}
        onMouseLeave={() => setHoveredTitle(null)}
      >
        {projects.map((project) => {
          const isHovered = hoveredTitle === project.title;
          const isDimmed = hoveredTitle !== null && !isHovered;

          return (
            <div
              key={project.title}
              className={cn(
                "py-5 first:pt-2 transition-opacity duration-200",
                isDimmed && "opacity-45",
              )}
            >
              <button
                type="button"
                onClick={() => {
                  setHoveredTitle(null);
                  setSelectedProject(project);
                }}
                onMouseEnter={(e) => {
                  updatePreviewPosition(e.clientY);
                  setHoveredTitle(project.title);
                }}
                onFocus={() => setHoveredTitle(project.title)}
                onBlur={() => setHoveredTitle(null)}
                className="group flex w-full items-start justify-between gap-4 text-left sm:items-center sm:gap-6"
              >
                <div className="flex min-w-0 flex-1 items-start gap-3.5">
                  <div className="mt-0.5 transition-transform duration-200 group-hover:scale-105">
                    <ProjectLogo project={project} />
                  </div>

                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-[17px] font-semibold leading-snug tracking-tight text-foreground transition-colors group-hover:text-foreground/85">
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
                          className="rounded-md border border-neutral-200/70 bg-neutral-100/90 px-2 py-0.5 text-[11px] font-medium text-foreground/70 dark:border-neutral-700/70 dark:bg-neutral-800/80 dark:text-foreground/75"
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
                </div>

                <span className="mt-1 inline-flex shrink-0 items-center gap-1 text-sm font-medium text-foreground/55 transition-all group-hover:translate-x-0.5 group-hover:text-foreground sm:mt-0">
                  <span className="hidden sm:inline">View</span>
                  <span aria-hidden="true">→</span>
                </span>
              </button>
            </div>
          );
        })}

        {/* Smooth right-side hover cover preview (never overlaps project titles) */}
        <AnimatePresence>
          {hoveredProject?.image && (
            <motion.div
              key={hoveredProject.title}
              style={{ y: previewY }}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute right-2 top-0 z-30 hidden w-[260px] overflow-hidden rounded-xl border border-neutral-200/90 bg-white shadow-2xl shadow-black/25 dark:border-neutral-700/80 dark:bg-neutral-900 md:block xl:left-[calc(100%+1.75rem)] xl:right-auto xl:w-[300px]"
            >
              <div className="relative aspect-[16/9] w-full">
                <Image
                  src={hoveredProject.image}
                  alt={`${hoveredProject.title} preview`}
                  fill
                  unoptimized
                  sizes="300px"
                  className="object-cover object-top"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {selectedProject && (
        <ProjectDialog
          project={selectedProject}
          open={Boolean(selectedProject)}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </>
  );
}
