"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import { useCallback, useState } from "react";
import { Reveal } from "@/components/home/Reveal";
import { cn } from "@/lib/cn";

export type FarmLineStation = {
  id: string;
  mark: string;
  title: string;
  copy: string;
};

type FarmLineJourneyProps = {
  stations: readonly FarmLineStation[];
};

const numerals = ["01", "02", "03", "04"] as const;

export function FarmLineJourney({ stations }: FarmLineJourneyProps) {
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const active = stations[activeIndex];

  const select = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  return (
    <div className="relative mt-14 overflow-hidden rounded-sm border border-line bg-canvas-muted">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 top-6 font-serif text-[9rem] leading-none text-gold/[0.07] md:text-[11rem]"
      >
        {numerals[activeIndex]}
      </div>

      <div className="relative grid gap-0 lg:grid-cols-[minmax(0,17rem)_1fr]">
        <nav
          aria-label="Farm to buyer stations"
          className="border-b border-line lg:border-b-0 lg:border-r"
        >
          <ol className="flex gap-0 overflow-x-auto p-3 lg:flex-col lg:overflow-visible lg:p-5">
            {stations.map((station, i) => {
              const isActive = i === activeIndex;
              return (
                <li key={station.id} className="shrink-0 lg:shrink">
                  <button
                    type="button"
                    onClick={() => select(i)}
                    className={cn(
                      "group relative flex w-full min-w-[9.5rem] items-start gap-3 rounded-sm px-3 py-3 text-left transition-colors lg:min-w-0 lg:px-2 lg:py-4",
                      isActive ? "bg-canvas" : "hover:bg-canvas/70",
                    )}
                    aria-current={isActive ? "step" : undefined}
                  >
                    <span
                      className={cn(
                        "relative z-[1] mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border font-sans text-xs font-bold tracking-wide transition-colors",
                        isActive
                          ? "border-gold bg-gold text-ink"
                          : "border-line bg-canvas text-ink-muted group-hover:border-gold/50",
                      )}
                    >
                      {numerals[i]}
                    </span>
                    <span className="hidden min-w-0 pt-1 lg:block">
                      <span
                        className={cn(
                          "block font-sans text-[10px] font-semibold uppercase tracking-[0.22em]",
                          isActive ? "text-gold-dark" : "text-ink-muted",
                        )}
                      >
                        {station.mark}
                      </span>
                      <span
                        className={cn(
                          "mt-1 block font-serif text-base leading-snug tracking-tight",
                          isActive ? "text-ink" : "text-ink-soft",
                        )}
                      >
                        {station.title}
                      </span>
                    </span>
                    {i < stations.length - 1 ? (
                      <span
                        aria-hidden
                        className="absolute bottom-0 left-[1.35rem] top-[2.75rem] hidden w-px bg-gold/35 lg:block"
                      />
                    ) : null}
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="relative min-h-[16rem] p-6 md:p-8 lg:min-h-[18rem]">
          <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-gold lg:hidden">
            {active.mark}
          </p>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.id}
              initial={reducedMotion ? false : { opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, x: -10 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3 className="mt-1 font-serif text-2xl tracking-tight text-ink md:text-3xl lg:mt-0">
                {active.title}
              </h3>
              <p className="mt-4 max-w-xl font-sans text-base leading-relaxed text-ink-muted md:text-lg">
                {active.copy}
              </p>
            </motion.div>
          </AnimatePresence>

          <motion.div
            className="mt-8 flex flex-wrap gap-2"
            layout
            aria-hidden
          >
            {stations.map((s, i) => (
              <span
                key={s.id}
                className={cn(
                  "h-1 rounded-full transition-all duration-500",
                  i === activeIndex
                    ? "w-12 bg-gold"
                    : "w-6 bg-line",
                )}
              />
            ))}
          </motion.div>
        </div>
      </div>

      <Reveal delay={0.06}>
        <div className="grid grid-cols-2 gap-px border-t border-line bg-line md:grid-cols-4">
          {stations.map((station, i) => (
            <button
              key={`foot-${station.id}`}
              type="button"
              onClick={() => select(i)}
              className={cn(
                "bg-canvas-muted px-4 py-4 text-left transition-colors hover:bg-canvas",
                i === activeIndex && "bg-canvas",
              )}
            >
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                {station.mark}
              </p>
              <p className="mt-1 font-sans text-xs leading-snug text-ink-muted">
                {station.title}
              </p>
            </button>
          ))}
        </div>
      </Reveal>
    </div>
  );
}