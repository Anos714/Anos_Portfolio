import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArticleBody } from "@/components/blog/ArticleBody";
import { ShareButton } from "@/components/blog/ShareButton";
import { FloatingToc } from "@/components/blog/FloatingToc";
import { UtterancesComments } from "@/components/blog/UtterancesComments";
import {
  blogUrl,
  getAllBlogSlugs,
  getBlogBySlug,
  getRelatedBlogs,
} from "@/data/blogs";
import { site } from "@/data/site";
import { siteUrl } from "@/lib/site";

export function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return {};

  const url = `${siteUrl}${blogUrl(post.slug)}`;
  const ogImages = post.coverImage
    ? [{ url: post.coverImage, width: 1200, height: 675, alt: post.coverAlt }]
    : undefined;

  return {
    title: post.title,
    description: post.subtitle,
    keywords: post.tags,
    authors: [{ name: site.name, url: siteUrl }],
    alternates: { canonical: blogUrl(post.slug) },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.subtitle,
      publishedTime: post.dateISO,
      authors: [site.name],
      tags: post.tags,
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.subtitle,
      creator: "@RahulSain714",
      images: post.coverImage ? [post.coverImage] : undefined,
    },
  };
}

function CalendarIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-4 shrink-0"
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

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  const related = getRelatedBlogs(post.slug, 3);

  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-2xl px-4 pb-24 pt-6">
        <div className="mb-8">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-medium text-foreground/60 transition-colors hover:bg-neutral-100 hover:text-foreground dark:hover:bg-neutral-800/70"
          >
            <span aria-hidden="true">←</span>
            Back to Blogs
          </Link>
        </div>

        <article id="article-content">
          {post.coverImage && (
            <div className="relative mb-8 aspect-[16/9] w-full overflow-hidden rounded-xl border border-neutral-200/80 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900">
              <Image
                src={post.coverImage}
                alt={post.coverAlt}
                fill
                priority
                unoptimized
                sizes="(max-width: 672px) 100vw, 640px"
                className="object-cover"
              />
            </div>
          )}

          <header className="mb-8 space-y-4">
            <h1 className="font-serif text-4xl font-normal leading-[1.1] tracking-tight text-foreground text-balance sm:text-5xl">
              {post.title}
            </h1>

            <p className="text-lg leading-relaxed text-foreground/60 text-pretty">
              {post.subtitle}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="flex items-center gap-2 text-sm text-foreground/55">
                <CalendarIcon />
                <time dateTime={post.dateISO}>{post.date}</time>
                <span aria-hidden="true">·</span>
                <span>{post.readTime} min read</span>
              </div>

              <ShareButton title={post.title} slug={post.slug} />
            </div>

            <div className="h-px w-full bg-neutral-200 dark:bg-neutral-800" />
          </header>

          <ArticleBody html={post.html} />
        </article>

        <UtterancesComments />

        {related.length > 0 && (
          <section
            aria-label="Related posts"
            className="mt-16 border-t border-neutral-200 pt-10 dark:border-neutral-800"
          >
            <h2 className="mb-6 text-xl font-semibold tracking-tight text-foreground">
              Related Posts
            </h2>

            <div className="flex flex-col divide-y divide-neutral-200/70 dark:divide-neutral-800/80">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={blogUrl(item.slug)}
                  className="group flex flex-col gap-2 py-5 first:pt-0 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <h3 className="font-serif text-2xl font-normal leading-snug text-foreground transition-colors group-hover:text-foreground/75">
                      {item.title}
                    </h3>
                    <p className="line-clamp-1 text-sm text-foreground/55">
                      {item.subtitle}
                    </p>
                    <div className="flex items-center gap-1.5 pt-1 text-xs text-foreground/45">
                      <CalendarIcon />
                      <time dateTime={item.dateISO}>{item.date}</time>
                    </div>
                  </div>

                  <span className="shrink-0 text-sm font-medium text-foreground/60 transition-transform group-hover:translate-x-0.5 group-hover:text-foreground">
                    Read more →
                  </span>
                </Link>
              ))}
            </div>

            <div className="mt-8 flex justify-center">
              <Link
                href="/blogs"
                className="inline-flex items-center rounded-xl bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-85"
              >
                View All Blogs
              </Link>
            </div>
          </section>
        )}
      </main>

      <FloatingToc headings={post.headings} title={post.title} />
      <Footer />
    </>
  );
}
