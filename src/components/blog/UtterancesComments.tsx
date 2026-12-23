"use client";

import { useEffect, useRef, useState } from "react";

const REPO = "Anos714/Anos_Portfolio";
const UTTERANCES_ORIGIN = "https://utteranc.es";

function getTheme() {
  return document.documentElement.classList.contains("dark")
    ? "github-dark"
    : "github-light";
}

function buildIframeSrc(pathname: string, theme: string): string {
  const params = new URLSearchParams({
    repo: REPO,
    "issue-term": "pathname",
    label: "blog-comment",
    theme,
    origin: window.location.origin,
    pathname,
    url: window.location.href,
    title: document.title,
    description:
      document
        .querySelector<HTMLMetaElement>('meta[name="description"]')
        ?.content ?? "",
    "og:title":
      document
        .querySelector<HTMLMetaElement>('meta[property="og:title"]')
        ?.content ?? document.title,
  });

  return `${UTTERANCES_ORIGIN}/utterances.html?${params.toString()}`;
}

export function UtterancesComments() {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [height, setHeight] = useState<number>(220);

  // Build iframe URL on the client so we never rely on utteranc.es/client.js's
  // `document.currentScript.insertAdjacentHTML`, which throws
  // NoModificationAllowedError under React StrictMode double-mounts.
  useEffect(() => {
    const pathname = window.location.pathname;
    const rafId = window.requestAnimationFrame(() => {
      setSrc(buildIframeSrc(pathname, getTheme()));
    });

    const onMessage = (event: MessageEvent) => {
      if (event.origin !== UTTERANCES_ORIGIN) return;
      const data = event.data as { type?: string; height?: number } | null;
      if (data?.type === "resize" && typeof data.height === "number") {
        setHeight(Math.max(200, Math.ceil(data.height)));
      }
    };

    const observer = new MutationObserver(() => {
      const win = iframeRef.current?.contentWindow;
      if (win) {
        win.postMessage(
          { type: "set-theme", theme: getTheme() },
          UTTERANCES_ORIGIN,
        );
      }
    });

    window.addEventListener("message", onMessage);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("message", onMessage);
      observer.disconnect();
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
      <div className="min-h-[200px] w-full">
        {src && (
          <iframe
            ref={iframeRef}
            src={src}
            title="Comments"
            scrolling="no"
            style={{ height: `${height}px` }}
            className="w-full border-0"
          />
        )}
      </div>
    </section>
  );
}
