import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { cn, formatRelativeTime, getInitials } from "./utils";
import { blogUrl, getAllBlogs, getBlogBySlug, getRelatedBlogs } from "@/data/blogs";
import { formatContributionDate } from "@/data/contributions";

describe("cn", () => {
  test("merges conflicting Tailwind classes", () => {
    assert.equal(cn("px-2 py-1", "px-4"), "py-1 px-4");
  });

  test("ignores falsy values", () => {
    assert.equal(
      cn("text-sm", false, null, undefined, "font-bold"),
      "text-sm font-bold",
    );
  });
});

describe("getInitials", () => {
  test("returns up to two uppercase initials", () => {
    assert.equal(getInitials("Rahul Sain"), "RS");
    assert.equal(getInitials("Ada Lovelace Byron"), "AL");
  });

  test("handles extra whitespace and empty strings", () => {
    assert.equal(getInitials("  single  "), "S");
    assert.equal(getInitials("   "), "");
  });
});

describe("formatRelativeTime", () => {
  test("returns empty string for invalid dates", () => {
    assert.equal(formatRelativeTime(new Date("not-a-date")), "");
  });

  test("formats valid past dates", () => {
    const twoHoursAgo = new Date(Date.now() - 2 * 60 * 60 * 1000);
    assert.match(formatRelativeTime(twoHoursAgo), /hour/);
  });
});

describe("local blogs", () => {
  test("builds internal blog URL from slug", () => {
    assert.equal(blogUrl("fafo-learning"), "/blogs/fafo-learning");
  });

  test("contains exactly the 10 curated posts", () => {
    const posts = getAllBlogs();
    assert.equal(posts.length, 10);
    assert.ok(posts.every((p) => p.slug && p.title && p.dateISO));
  });

  test("looks up posts and returns up to 3 related posts excluding self", () => {
    const post = getBlogBySlug("docker-is-not-a-vm");
    assert.ok(post);
    assert.ok(post.html.length > 0);
    assert.ok(post.headings.length > 0);

    const related = getRelatedBlogs("docker-is-not-a-vm", 3);
    assert.equal(related.length, 3);
    assert.ok(related.every((r) => r.slug !== "docker-is-not-a-vm"));
  });
});

describe("formatContributionDate", () => {
  test("formats ISO dates cleanly and passes invalid dates through", () => {
    assert.equal(formatContributionDate("2026-01-15"), "Jan 15, 2026");
    assert.equal(formatContributionDate("invalid"), "invalid");
  });
});
