"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { blogUrl, type Blog } from "@/data/blogs";
import { cn } from "@/lib/utils";

const INITIAL_TAG_LIMIT = 5;

const TAG_LABELS: Record<string, string> = {
  devops: "DevOps",
  docker: "Docker",
  linux: "Linux",
  networking: "Networking",
  programming: "Programming",
  "cloud-computing": "Cloud",
  "software-development": "Engineering",
  "artificial-intelligence": "AI",
  "model-context-protocol": "MCP",
  typescript: "TypeScript",
  go: "Go",
  python: "Python",
  careers: "Careers",
  college: "College",
  "life-lessons": "Personal",
  learning: "Personal",
};

function formatTagLabel(tag: string): string {
  return (
    TAG_LABELS[tag] ??
    tag
      .split("-")
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" ")
  );
}

function getDisplayTags(post: Blog): string[] {
  const seen = new Set<string>();
  const labels: string[] = [];
  for (const tag of post.tags) {
    const label = formatTagLabel(tag);
    if (!seen.has(label)) {
      seen.add(label);
      labels.push(label);
    }
  }
  return labels;
}

function CalendarIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-3.5 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

export function BlogFeed({ posts }: { posts: Blog[] }) {
  const [activeTag, setActiveTag] = useState<string>("All");
  const [showAllTags, setShowAllTags] = useState(false);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  const enrichedPosts = useMemo(
    () =>
      posts.map((post) => ({
        post,
        labels: getDisplayTags(post),
      })),
    [posts],
  );

  const tagCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const item of enrichedPosts) {
      for (const label of item.labels) {
        map.set(label, (map.get(label) ?? 0) + 1);
      }
    }
    return [...map.entries()].sort(
      (a, b) => b[1] - a[1] || a[0].localeCompare(b[0]),
    );
  }, [enrichedPosts]);

  const hiddenCount = Math.max(0, tagCounts.length - INITIAL_TAG_LIMIT);
  const visibleTags = showAllTags
    ? tagCounts
    : tagCounts.slice(0, INITIAL_TAG_LIMIT);

  const filtered = useMemo(() => {
    if (activeTag === "All") return enrichedPosts;
    return enrichedPosts.filter((item) => item.labels.includes(activeTag));
  }, [activeTag, enrichedPosts]);

  return (
    <div className="flex flex-col gap-10">
      {/* Tag Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setActiveTag("All")}
          className={cn(
            "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
            activeTag === "All"
              ? "border-foreground bg-foreground text-background"
              : "border-neutral-200 bg-neutral-100/80 text-foreground/70 hover:border-neutral-300 hover:text-foreground dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-700",
          )}
        >
          <span>All</span>
          <span
            className={cn(
              "rounded-full px-1.5 py-0.5 font-mono text-[10px] leading-none tabular-nums",
              activeTag === "All"
                ? "bg-background/15 text-background"
                : "bg-neutral-200/80 text-foreground/60 dark:bg-neutral-800 dark:text-foreground/55",
            )}
          >
            {posts.length}
          </span>
        </button>

        {visibleTags.map(([label, count]) => {
          const isActive = activeTag === label;
          return (
            <button
              key={label}
              type="button"
              onClick={() => setActiveTag(label)}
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

      {/* Blog Post Rows with Floating Hover Cover Preview */}
      {filtered.length === 0 ? (
        <p className="text-sm text-foreground/50">
          No posts found under “{activeTag}”.
        </p>
      ) : (
        <div
          className="relative flex flex-col divide-y divide-neutral-200/70 dark:divide-neutral-800/70"
          onMouseLeave={() => setHoveredSlug(null)}
        >
          {filtered.map(({ post, labels }) => {
            const isHovered = hoveredSlug === post.slug;
            const isDimmed = hoveredSlug !== null && !isHovered;

            return (
              <div
                key={post.slug}
                className={cn(
                  "relative py-6 first:pt-2 transition-all duration-200",
                  isDimmed && "opacity-35 blur-[1.5px]",
                )}
              >
                <Link
                  href={blogUrl(post.slug)}
                  onMouseEnter={() => setHoveredSlug(post.slug)}
                  onFocus={() => setHoveredSlug(post.slug)}
                  onBlur={() => setHoveredSlug(null)}
                  className="group flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                >
                  <div className="min-w-0 flex-1 space-y-2">
                    <h2 className="text-lg font-semibold leading-snug tracking-tight text-foreground transition-colors group-hover:text-foreground/85 sm:text-[19px]">
                      {post.title}
                    </h2>

                    <p className="line-clamp-2 text-sm leading-relaxed text-foreground/55">
                      {post.subtitle}
                    </p>

                    <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                      {labels.slice(0, 3).map((label) => (
                        <span
                          key={label}
                          className="rounded-md border border-neutral-200/70 bg-neutral-100 px-2 py-0.5 text-[11px] font-medium text-foreground/70 dark:border-neutral-700/70 dark:bg-neutral-800/90 dark:text-foreground/75"
                        >
                          {label}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-1.5 pt-0.5 text-xs text-foreground/50">
                      <CalendarIcon />
                      <time dateTime={post.dateISO}>{post.date}</time>
                    </div>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-foreground/60 transition-all group-hover:translate-x-0.5 group-hover:text-foreground">
                    Read more
                    <span aria-hidden="true">→</span>
                  </span>
                </Link>

                {/* Floating cover preview card on hover (desktop) */}
                <AnimatePresence>
                  {isHovered && post.coverImage && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.96 }}
                      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                      className="pointer-events-none absolute left-1/2 top-[calc(100%-0.25rem)] z-30 hidden w-[320px] -translate-x-1/3 overflow-hidden rounded-xl border border-neutral-200/90 bg-white shadow-2xl shadow-black/30 dark:border-neutral-700/80 dark:bg-neutral-900 sm:block"
                    >
                      <div className="w-full overflow-hidden">
                        <Image
                          src={post.coverImage}
                          alt={post.coverAlt}
                          width={1024}
                          height={576}
                          unoptimized
                          sizes="340px"
                          className="block h-auto w-full"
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
    </div>
  );
}
