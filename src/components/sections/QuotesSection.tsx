import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";

export function QuotesSection() {
  return (
    <section id="quotes" className="scroll-mt-24">
      <Reveal>
        <div className="flex flex-col gap-3">
          <SectionHeading>What drives me?</SectionHeading>

          <figure className="rounded-xl border border-neutral-200/80 bg-neutral-50 px-5 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_1px_2px_rgba(0,0,0,0.04)] dark:border-white/10 dark:bg-[#0d0d0d] dark:shadow-[inset_0_1px_6px_rgba(255,255,255,0.06)]">
            <blockquote className="font-mono text-sm italic leading-relaxed text-foreground/80">
              &ldquo;Survivable pain can become raw fuel if you keep
              moving.&rdquo;
            </blockquote>
            <figcaption className="mt-1.5 text-right font-mono text-[11px] text-foreground/35">
              — Sung Jinwoo, Solo Leveling
            </figcaption>
          </figure>
        </div>
      </Reveal>
    </section>
  );
}
