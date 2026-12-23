"use client";

import { useEffect, useRef, useState } from "react";

const REPO = "Anos714/Anos_Portfolio";
const UTTERANCES_ORIGIN = "https://utteranc.es";
const SESSION_KEY = "utterances-session";

function getTheme() {
  return document.documentElement.classList.contains("dark")
    ? "github-dark"
    : "github-light";
}

/**
 * Mirror utteranc.es/client.js OAuth handoff:
 * after GitHub sign-in, utteranc.es redirects back with `?utterances=<token>`.
 * We persist it in localStorage, strip it from the URL, and forward it to the
 * iframe as the `session` query param so the user stays signed in.
 */
function readAndPersistSession(): string {
  const url = new URL(window.location.href);
  const token = url.searchParams.get("utterances");
  if (token) {
    try {
      window.localStorage.setItem(SESSION_KEY, token);
    } catch {
      // Ignore storage errors (private mode / blocked storage).
    }
    url.searchParams.delete("utterances");
    window.history.replaceState(null, document.title, url.toString());
    return token;
  }

  try {
    return window.localStorage.getItem(SESSION_KEY) ?? "";
  } catch {
    return "";
  }
}

function buildIframeSrc(
  pathname: string,
  theme: string,
  session: string,
): string {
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

  if (session) {
    params.set("session", session);
  }

  return `${UTTERANCES_ORIGIN}/utterances.html?${params.toString()}`;
}

export function UtterancesComments() {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [height, setHeight] = useState<number>(220);

  // Build iframe URL on the client so we avoid utteranc.es/client.js's
  // `document.currentScript.insertAdjacentHTML` StrictMode crash while still
  // completing the OAuth `?utterances=<token>` session handoff.
  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      const session = readAndPersistSession();
      setSrc(buildIframeSrc(window.location.pathname, getTheme(), session));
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
            style={{ height: `${height}px`, colorScheme: "normal" }}
            onLoad={() => {
              iframeRef.current?.contentWindow?.postMessage(
                { type: "set-theme", theme: getTheme() },
                UTTERANCES_ORIGIN,
              );
            }}
            className="w-full border-0 bg-transparent"
          />
        )}
      </div>
    </section>
  );
}
