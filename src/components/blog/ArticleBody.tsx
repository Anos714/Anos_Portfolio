"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function ArticleBody({ html }: { html: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [zoomed, setZoomed] = useState<{ src: string; alt: string } | null>(
    null,
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && target.tagName === "IMG") {
        const img = target as HTMLImageElement;
        if (img.src) {
          setZoomed({ src: img.src, alt: img.alt || "" });
        }
      }
    };

    el.addEventListener("click", handleClick);
    return () => el.removeEventListener("click", handleClick);
  }, []);

  useEffect(() => {
    if (!zoomed) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setZoomed(null);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [zoomed]);

  return (
    <>
      <div
        ref={containerRef}
        className="article-prose"
        dangerouslySetInnerHTML={{ __html: html }}
      />

      <AnimatePresence>
        {zoomed && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Zoomed image preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setZoomed(null)}
            className="fixed inset-0 z-[10001] flex cursor-zoom-out items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.img
              src={zoomed.src}
              alt={zoomed.alt}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="max-h-[90vh] max-w-[92vw] rounded-xl bg-white object-contain shadow-2xl dark:bg-neutral-900"
            />
            <button
              type="button"
              onClick={() => setZoomed(null)}
              aria-label="Close image preview"
              className="fixed right-5 top-5 rounded-full border border-white/20 bg-black/60 px-3 py-1.5 font-mono text-xs text-white/90 transition-colors hover:bg-black"
            >
              esc
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
