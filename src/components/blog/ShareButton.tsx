"use client";

import { useState } from "react";

export function ShareButton({
  title,
  slug,
}: {
  title: string;
  slug: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const url = `${window.location.origin}/blogs/${slug}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers / restricted contexts
      const input = document.createElement("input");
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleShareX = () => {
    const url = `${window.location.origin}/blogs/${slug}`;
    const intent = new URL("https://x.com/intent/tweet");
    intent.searchParams.set("text", title);
    intent.searchParams.set("url", url);
    window.open(intent.toString(), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={handleCopy}
        aria-label="Copy article link"
        className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-200 bg-transparent px-3.5 py-1.5 text-xs font-medium text-foreground/80 transition-colors hover:border-neutral-300 hover:bg-neutral-50 hover:text-foreground dark:border-neutral-800 dark:hover:border-neutral-700 dark:hover:bg-neutral-900"
      >
        {copied ? (
          <>
            <svg
              viewBox="0 0 24 24"
              className="size-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
            Copied
          </>
        ) : (
          <>
            <svg
              viewBox="0 0 24 24"
              className="size-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
              <polyline points="16 6 12 2 8 6" />
              <line x1="12" y1="2" x2="12" y2="15" />
            </svg>
            Share
          </>
        )}
      </button>

      <button
        type="button"
        onClick={handleShareX}
        aria-label="Share on X"
        title="Share on X"
        className="inline-flex size-8 items-center justify-center rounded-xl border border-neutral-200 text-foreground/70 transition-colors hover:border-neutral-300 hover:bg-neutral-50 hover:text-foreground dark:border-neutral-800 dark:hover:border-neutral-700 dark:hover:bg-neutral-900"
      >
        <svg
          viewBox="0 0 24 24"
          className="size-3.5"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
        </svg>
      </button>
    </div>
  );
}
