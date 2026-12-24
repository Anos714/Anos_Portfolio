import { Navbar } from "@/components/Navbar";
import { DottedDivider } from "@/components/DottedDivider";
import { Reveal } from "@/components/Reveal";
import { BlogFeed } from "@/components/blog/BlogFeed";
import { getAllBlogs } from "@/data/blogs";
import { DottedLink } from "@/components/DottedLink";
import { Footer } from "@/components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blogs",
  description:
    "Thoughts, tutorials, and insights on engineering and programming.",
  alternates: { canonical: "/blogs" },
};

export default function BlogsPage() {
  const posts = getAllBlogs();

  return (
    <>
      <Navbar />
      <main>
        <div className="mx-auto max-w-2xl px-4 pb-16 pt-8">
          <Reveal>
            <header className="mb-8 space-y-2">
              <h1 className="font-mono text-sm font-light uppercase tracking-wide text-foreground/40">
                Blogs
              </h1>
              <p className="text-base text-foreground/55">
                Thoughts, tutorials, and insights on engineering and
                programming.
              </p>
            </header>
          </Reveal>

          <BlogFeed posts={posts} />

          <div className="my-12 w-full shrink-0">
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
