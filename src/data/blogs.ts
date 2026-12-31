import { post as fafoLearning } from "./blog-posts/fafo-learning";
import { post as devopsNetworking } from "./blog-posts/devops-networking";
import { post as chmod777Linux } from "./blog-posts/chmod-777-linux";
import { post as learnedHtmlCssJs } from "./blog-posts/learned-html-css-js-three-times";
import { post as dockerIsNotAVm } from "./blog-posts/docker-is-not-a-vm";
import { post as fromRestToMcp } from "./blog-posts/from-rest-to-mcp";
import { post as goEp01Foundations } from "./blog-posts/go-ep01-foundations";
import { post as goEp02DataStructures } from "./blog-posts/go-ep02-data-structures";
import { post as kubernetesPart1 } from "./blog-posts/kubernetes-part-1";
import { post as kubernetesPart2 } from "./blog-posts/kubernetes-part-2";

export type BlogHeading = {
  id: string;
  text: string;
  level: 2 | 3;
};

export type BlogPost = {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  dateISO: string;
  year: string;
  readTime: number;
  tags: string[];
  coverImage: string | null;
  coverAlt: string;
  mediumUrl: string;
  headings: BlogHeading[];
  html: string;
};

export type Blog = Omit<BlogPost, "html" | "headings">;

const ALL_POSTS: BlogPost[] = [
  kubernetesPart2,
  kubernetesPart1,
  goEp02DataStructures,
  goEp01Foundations,
  dockerIsNotAVm,
  learnedHtmlCssJs,
  chmod777Linux,
  devopsNetworking,
  fafoLearning,
  fromRestToMcp,
].sort((a, b) => b.dateISO.localeCompare(a.dateISO));

export function blogUrl(slug: string): string {
  return `/blogs/${slug}`;
}

export function getAllBlogs(): Blog[] {
  return ALL_POSTS.map(({ html, headings, ...summary }) => {
    void html;
    void headings;
    return summary;
  });
}

export function getAllBlogSlugs(): string[] {
  return ALL_POSTS.map((post) => post.slug);
}

export function getBlogBySlug(slug: string): BlogPost | null {
  return ALL_POSTS.find((post) => post.slug === slug) ?? null;
}

export function getRelatedBlogs(currentSlug: string, limit = 3): Blog[] {
  const current = getBlogBySlug(currentSlug);
  const currentTags = new Set(current?.tags ?? []);

  return ALL_POSTS.filter((post) => post.slug !== currentSlug)
    .map((post) => {
      const overlap = post.tags.reduce(
        (count, tag) => count + (currentTags.has(tag) ? 1 : 0),
        0,
      );
      return { post, overlap };
    })
    .sort(
      (a, b) =>
        b.overlap - a.overlap || b.post.dateISO.localeCompare(a.post.dateISO),
    )
    .slice(0, limit)
    .map(({ post: { html, headings, ...summary } }) => {
      void html;
      void headings;
      return summary;
    });
}
