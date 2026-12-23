"use client";

import { useEffect, useRef } from "react";

const REPO = "Anos714/Anos_Portfolio";

function getTheme() {
  return document.documentElement.classList.contains("dark")
    ? "github-dark"
    : "github-light";
}

export function UtterancesComments() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Clear any previous embed (e.g. StrictMode double-mount or navigation).
    container.innerHTML = "";

    const script = document.createElement("script");
    script.src = "https://utteranc.es/client.js";
    script.async = true;
    script.crossOrigin = "anonymous";
    script.setAttribute("repo", REPO);
    script.setAttribute("issue-term", "pathname");
    script.setAttribute("label", "blog-comment");
    script.setAttribute("theme", getTheme());
    container.appendChild(script);

    // Sync theme changes with the utterances iframe.
    const observer = new MutationObserver(() => {
      const iframe = container.querySelector<HTMLIFrameElement>(
        "iframe.utterances-frame",
      );
      if (iframe?.contentWindow) {
        iframe.contentWindow.postMessage(
          { type: "set-theme", theme: getTheme() },
          "https://utteranc.es",
        );
      }
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => {
      observer.disconnect();
      container.innerHTML = "";
    };
  }, []);

  return (
    <section
      aria-label="Comments"
      className="mt-16 border-t border-neutral-200 pt-10 dark:border-neutral-800"
    >
      <h2 className="mb-6 text-xl font-semibold tracking-tight text-foreground">
        Comments
      </h2>
      <div ref={containerRef} className="min-h-[180px]" />
    </section>
  );
}
