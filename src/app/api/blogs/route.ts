import { NextResponse } from "next/server";
import { getAllBlogs } from "@/data/blogs";

/**
 * Lightweight local blog index for the command palette.
 */
export function GET() {
  const posts = getAllBlogs();
  return NextResponse.json(posts, {
    headers: {
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
