"use client";

import { Reveal } from "@/components/home/Reveal";
import { harvestStations } from "@/data/harvest-path";

export function HarvestPath() {
  return (
    <section
      aria-labelledby="harvest-path-heading"
      className="relative overflow-hidden bg-forest-rich py-20 text-canvas md:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-4rem] top-10 font-serif text-[11rem] leading-none text-canvas/[0.04] md:right-8 md:text-[14rem]"
      >
        IV
      </div>

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-3xl">
          <Reveal>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.32em] text-gold-light">
              Harvest to hold
            </p>
            <h2
              id="harvest-path-heading"
              className="mt-3 text-balance font-serif text-3xl tracking-tight md:text-5xl"
            >
              The crop does not change hands in the dark
            </h2>
            <p className="mt-5 max-w-xl font-sans text-base leading-relaxed text-canvas/85 md:text-lg">
              Four stations sit between the field and the container. Each one
              leaves a mark on the lot — so the crate that leaves can still be
              named.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 hidden items-center gap-4 font-sans text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-gold-light md:flex">
          <span>Field</span>
          <span className="h-px flex-1 bg-gold/50" />
          <span className="inline-flex h-2 w-2 rounded-full bg-gold" />
          <span className="h-px flex-1 bg-gold/50" />
          <span>Container</span>
        </div>

        <ol className="relative mt-12 grid grid-cols-1 gap-0 md:mt-10 md:grid-cols-4">
          <span
            aria-hidden
            className="absolute bottom-3 left-3 top-3 w-px bg-gold/35 md:bottom-auto md:left-0 md:right-0 md:top-7 md:h-px md:w-auto"
          />

          {harvestStations.map((station, index) => (
            <li
              key={station.id}
              className="relative md:px-6 md:first:pl-0 md:last:pr-0"
            >
              <Reveal delay={Math.min(index * 0.1, 0.3)}>
                <div className="flex gap-5 md:block">
                  <span className="relative z-[1] mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gold bg-forest-rich md:mt-4">
                    <span className="h-2 w-2 rounded-full bg-gold" />
                  </span>
                  <div className="pb-12 md:pb-0 md:pt-8">
                    <p className="font-sans text-xs font-semibold uppercase tracking-[0.28em] text-gold-light">
                      {station.numeral} · {station.kicker}
                    </p>
                    <h3 className="mt-3 font-serif text-2xl tracking-tight md:text-[1.7rem]">
                      {station.title}
                    </h3>
                    <p className="mt-3 max-w-xs font-sans text-sm leading-relaxed text-canvas/80">
                      {station.copy}
                    </p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal delay={0.16}>
          <div className="mt-4 border-t border-gold/30 pt-8 md:mt-8">
            <p className="max-w-2xl font-serif text-lg italic text-canvas/90 md:text-xl">
              Every lot can still be walked back to the hands that grew it.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
