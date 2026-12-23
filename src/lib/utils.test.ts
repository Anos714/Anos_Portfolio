import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { cn, formatRelativeTime, getInitials } from "./utils";
import { blogUrl } from "@/data/blogs";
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

describe("blogUrl", () => {
  test("builds full blog URL from slug", () => {
    assert.equal(
      blogUrl("hello-world"),
      "https://inkwell-blogs.pages.dev/blogs/hello-world",
    );
  });
});

describe("formatContributionDate", () => {
  test("formats ISO dates cleanly and passes invalid dates through", () => {
    assert.equal(formatContributionDate("2026-01-15"), "Jan 15, 2026");
    assert.equal(formatContributionDate("invalid"), "invalid");
  });
});
