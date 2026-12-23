"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { BlogHeading } from "@/data/blogs";
import { cn } from "@/lib/utils";

const RING_SIZE = 20;
const STROKE = 2;
const RADIUS = (RING_SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function FloatingToc({
  headings,
  title,
}: {
  headings: BlogHeading[];
  title: string;
}) {
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? "");
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const article = document.getElementById("article-content");
      if (!article) return;

      const rect = article.getBoundingClientRect();
      const total = Math.max(1, article.offsetHeight - window.innerHeight * 0.6);
      const scrolled = Math.max(0, -rect.top + window.innerHeight * 0.15);
      setProgress(Math.min(1, scrolled / total));

      if (headings.length === 0) return;

      let current = headings[0].id;
      for (const h of headings) {
        const el = document.getElementById(h.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= 160) {
          current = h.id;
        } else {
          break;
        }
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [headings]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  if (headings.length === 0) return null;

  const activeHeading =
    headings.find((h) => h.id === activeId)?.text ?? title;
  const dashOffset = CIRCUMFERENCE * (1 - progress);

  const jumpTo = (id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  return (
    <>
      {/* Subtle bottom edge blur framing the floating pill */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-40 h-16 bg-gradient-to-t from-background via-background/70 to-transparent"
      />

      <div
        ref={wrapperRef}
        className="fixed bottom-5 left-1/2 z-50 flex w-full max-w-[min(92vw,340px)] -translate-x-1/2 flex-col items-center gap-2"
      >
        <AnimatePresence>
          {open && (
            <motion.nav
              aria-label="Table of contents"
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="max-h-[55vh] w-full overflow-y-auto overscroll-contain rounded-2xl border border-white/10 bg-[#09090B]/95 p-2 text-white shadow-2xl backdrop-blur-md dark:bg-[#1a1a1a]/95"
            >
              <p className="px-3 pb-1.5 pt-1 font-mono text-[10px] uppercase tracking-wider text-white/40">
                On this page
              </p>
              <ul className="flex flex-col gap-0.5">
                {headings.map((heading) => {
                  const isActive = heading.id === activeId;
                  return (
                    <li key={heading.id}>
                      <button
                        type="button"
                        onClick={() => jumpTo(heading.id)}
                        className={cn(
                          "w-full rounded-lg px-3 py-1.5 text-left text-xs leading-snug transition-colors",
                          heading.level === 3 ? "pl-6" : "pl-3",
                          isActive
                            ? "bg-white/15 font-medium text-white"
                            : "text-white/65 hover:bg-white/10 hover:text-white",
                        )}
                      >
                        {heading.text}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label="Toggle table of contents"
          className="flex w-full items-center gap-2.5 rounded-full bg-[#09090B] px-3.5 py-2 text-white shadow-2xl ring-1 ring-white/10 transition-transform hover:scale-[1.01] active:scale-[0.99] dark:bg-[#1a1a1a]"
        >
          <span
            aria-hidden="true"
            className="size-1.5 shrink-0 rounded-full bg-white/90"
          />
          <span className="min-w-0 flex-1 truncate text-left text-[13px] font-medium text-white/90">
            {activeHeading}
          </span>
          <svg
            width={RING_SIZE}
            height={RING_SIZE}
            viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}
            className="shrink-0 -rotate-90"
            aria-hidden="true"
          >
            <circle
              cx={RING_SIZE / 2}
              cy={RING_SIZE / 2}
              r={RADIUS}
              fill="none"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth={STROKE}
            />
            <circle
              cx={RING_SIZE / 2}
              cy={RING_SIZE / 2}
              r={RADIUS}
              fill="none"
              stroke="#ffffff"
              strokeWidth={STROKE}
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={dashOffset}
            />
          </svg>
        </button>
      </div>
    </>
  );
}
