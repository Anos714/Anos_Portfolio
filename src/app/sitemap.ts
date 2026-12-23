import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { blogUrl, getAllBlogs } from "@/data/blogs";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/projects",
    "/tools",
    "/work",
    "/blogs",
    "/guestbook",
    "/inspiration",
    "/resume",
  ];
  const lastModified = new Date();

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified,
    changeFrequency: route === "" ? "monthly" : "weekly",
    priority: route === "" ? 1 : 0.8,
  }));

  const blogEntries: MetadataRoute.Sitemap = getAllBlogs().map((post) => ({
    url: `${siteUrl}${blogUrl(post.slug)}`,
    lastModified: new Date(post.dateISO),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticEntries, ...blogEntries];
}
