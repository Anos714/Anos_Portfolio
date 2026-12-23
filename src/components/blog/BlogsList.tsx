import Link from "next/link";
import { Reveal } from "../Reveal";
import { blogUrl, type Blog } from "@/data/blogs";

export function BlogsList({
  posts,
  detailed = false,
}: {
  posts: Blog[];
  detailed?: boolean;
}) {
  if (posts.length === 0) {
    return (
      <Reveal>
        <p className="text-sm text-foreground/50">More writing coming soon.</p>
      </Reveal>
    );
  }

  if (detailed) {
    return (
      <div className="flex flex-col divide-y divide-neutral-200/70 dark:divide-neutral-800/80">
        {posts.map((post, i) => (
          <Reveal key={post.slug} delay={i * 0.04}>
            <Link
              href={blogUrl(post.slug)}
              className="group flex flex-col gap-1.5 py-5 first:pt-0 sm:flex-row sm:items-start sm:justify-between sm:gap-6"
            >
              <div className="min-w-0 flex-1 space-y-1">
                <h2 className="font-serif text-2xl font-normal leading-snug text-foreground transition-colors group-hover:text-foreground/70">
                  {post.title}
                </h2>
                <p className="line-clamp-2 text-sm text-foreground/55">
                  {post.subtitle}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2 pt-1 font-mono text-xs font-light text-foreground/45 sm:flex-col sm:items-end sm:gap-0.5">
                <time dateTime={post.dateISO}>{post.date}</time>
                <span>{post.readTime} min read</span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {posts.map((post, i) => (
        <Reveal key={post.slug} delay={i * 0.05}>
          <Link
            href={blogUrl(post.slug)}
            className="group flex items-center justify-between gap-6 border-b border-neutral-100 pb-3 transition-colors duration-200 last:border-0 dark:border-neutral-800"
          >
            <span className="flex min-w-0 items-center gap-3 text-foreground transition-colors duration-200 group-hover:text-primary">
              <span className="size-1.5 shrink-0 rounded-full bg-neutral-300 transition-colors duration-200 group-hover:bg-neutral-900 dark:bg-neutral-700 dark:group-hover:bg-neutral-100" />
              <span className="truncate">{post.title}</span>
            </span>
            <span className="shrink-0 font-mono text-xs font-light text-foreground/50 transition-colors duration-200 group-hover:text-primary">
              {post.year}
            </span>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
