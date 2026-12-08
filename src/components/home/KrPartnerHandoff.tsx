"use client";

import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useTransform,
  useScroll,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/home/Reveal";
import { farmToBuyerStations } from "@/data/about";
import {
  krHomeTeaser,
  krPartnerMedia,
  krSupplyChain,
} from "@/data/kr-partner";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/cn";

const STATION_MS = 6000;
const numerals = ["01", "02", "03", "04"] as const;

export function KrPartnerHandoff() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [stationIndex, setStationIndex] = useState(0);
  const [activeMarket, setActiveMarket] = useState<string>("uk");
  const [deskImageId, setDeskImageId] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);

  const station = farmToBuyerStations[stationIndex];
  const market = krHomeTeaser.markets.find((m) => m.id === activeMarket);

  const inView = useInView(sectionRef, { amount: 0.25, once: false });
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const frameRotate = useTransform(scrollYProgress, [0, 1], [-1.5, 1.5]);

  const deskMarket = krHomeTeaser.markets.find((m) => m.id === deskImageId);
  const frameSrc = deskMarket?.portImage ?? krPartnerMedia.image;
  const frameAlt = deskMarket?.portAlt ?? krPartnerMedia.imageAlt;

  useEffect(() => {
    if (reducedMotion || paused || !inView) return;
    const id = window.setInterval(() => {
      setStationIndex((current) => (current + 1) % farmToBuyerStations.length);
    }, STATION_MS);
    return () => window.clearInterval(id);
  }, [reducedMotion, paused, inView]);

  const truckPulse = stationIndex === 3;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="kr-handoff-heading"
      className="relative overflow-hidden border-y border-line bg-canvas"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
      }}
    >
      <div
        aria-hidden
        className="h-1 w-full bg-[repeating-linear-gradient(90deg,var(--gold)_0,var(--gold)_3px,transparent_3px,transparent_8px)] opacity-20"
      />

      <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
        <Reveal>
          <div className="max-w-3xl">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.32em] text-gold">
              {krHomeTeaser.eyebrow}
            </p>
            <h2
              id="kr-handoff-heading"
              className="mt-3 font-serif text-3xl tracking-tight text-ink sm:text-4xl md:text-[2.65rem] md:leading-[1.08]"
            >
              {krHomeTeaser.headline}
            </h2>
            <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-ink-muted md:text-lg">
              {krHomeTeaser.lead}
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-6 md:mt-12">
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col border border-line bg-canvas-muted p-6 md:p-7">
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-gold-dark">
                Station · {station.mark}
              </p>
              <motion.p
                key={`num-${station.id}`}
                initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-2 font-serif text-5xl leading-none text-gold/25"
                aria-hidden
              >
                {numerals[stationIndex]}
              </motion.p>
              <div className="relative mt-2 min-h-[9rem] flex-1">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={station.id}
                    initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <h3 className="font-serif text-2xl tracking-tight text-ink md:text-[1.75rem]">
                      {station.title}
                    </h3>
                    <p className="mt-3 font-sans text-sm leading-relaxed text-ink-muted md:text-base">
                      {station.copy}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-6 h-1 overflow-hidden rounded-full bg-line">
                <motion.span
                  className="block h-full w-full origin-left bg-gold"
                  initial={false}
                  animate={{
                    scaleX: (stationIndex + 1) / farmToBuyerStations.length,
                  }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                />
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href={routes.aboutPartnerLane}
                  className="inline-flex items-center justify-center rounded-sm bg-forest-rich px-6 py-3 font-sans text-sm font-semibold uppercase tracking-[0.12em] text-canvas transition-colors hover:bg-forest-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  {krHomeTeaser.ctaAbout}
                </Link>
                <a
                  href={krSupplyChain.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-sm border border-line px-6 py-3 font-sans text-sm font-semibold text-ink transition-colors hover:border-gold hover:text-gold-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  Visit {krSupplyChain.name}
                  <span className="ml-1.5" aria-hidden>
                    ↗
                  </span>
                </a>
              </div>
              <p className="mt-3 font-sans text-xs text-ink-muted">
                {krHomeTeaser.ctaAboutHint}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.06} className="lg:col-span-4">
            <motion.div
              className="relative mx-auto w-full max-w-sm lg:max-w-none"
              style={{ rotate: reducedMotion ? 0 : frameRotate }}
            >
              <div
                aria-hidden
                className="absolute -left-2 -top-2 h-8 w-8 border-l-2 border-t-2 border-gold"
              />
              <div
                aria-hidden
                className="absolute -bottom-2 -right-2 h-8 w-8 border-b-2 border-r-2 border-gold"
              />
              <motion.div
                animate={
                  truckPulse && !deskMarket && !reducedMotion
                    ? { scale: [1, 1.02, 1] }
                    : { scale: 1 }
                }
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="relative aspect-[4/5] overflow-hidden border border-line bg-forest-rich shadow-[0_20px_50px_-24px_rgb(35_59_36_/_0.55)]"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={frameSrc}
                    className="absolute inset-0"
                    initial={reducedMotion ? false : { opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reducedMotion ? undefined : { opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Image
                      src={frameSrc}
                      alt={frameAlt}
                      fill
                      className="object-cover object-center"
                      sizes="(max-width: 1024px) 90vw, 22rem"
                      priority={!deskMarket}
                    />
                  </motion.div>
                </AnimatePresence>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-rich/92 via-forest-rich/40 to-transparent p-5 pt-16">
                  <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-light">
                    {deskMarket ? "Port lane" : "Road leg"}
                  </p>
                  <p className="mt-1 font-serif text-lg text-canvas">
                    {deskMarket
                      ? `HBX export → ${deskMarket.label}`
                      : `${station.mark} → ${activeMarket.toUpperCase()}`}
                  </p>
                </div>
              </motion.div>
              <p className="mt-4 text-center font-sans text-xs text-ink-muted lg:text-left">
                Hover or tap USA, UK, or UAE to preview the port leg. Default
                view is the truck lane from India.
              </p>
            </motion.div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-3">
            <div className="flex h-full flex-col border border-forest-rich/20 bg-forest-rich p-5 text-canvas md:p-6">
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-gold-light">
                {krHomeTeaser.marketsLabel}
              </p>
              <ul className="mt-4 flex-1 space-y-2">
                {krHomeTeaser.markets.map((item) => {
                  const active = activeMarket === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onMouseEnter={() => {
                          setActiveMarket(item.id);
                          setDeskImageId(item.id);
                        }}
                        onMouseLeave={() => setDeskImageId(null)}
                        onFocus={() => {
                          setActiveMarket(item.id);
                          setDeskImageId(item.id);
                        }}
                        onClick={() => {
                          setActiveMarket(item.id);
                          setDeskImageId(item.id);
                        }}
                        className={cn(
                          "w-full border-l-2 py-3 pl-4 text-left transition-all duration-300",
                          active
                            ? "border-gold bg-canvas/10"
                            : "border-canvas/20 hover:border-gold/50",
                        )}
                      >
                        <span className="flex items-baseline justify-between gap-2">
                          <span className="font-sans text-sm font-bold uppercase tracking-[0.14em]">
                            {item.label}
                          </span>
                          {active ? (
                            <motion.span
                              layoutId="desk-ping"
                              className="h-2 w-2 rounded-full bg-gold"
                              aria-hidden
                            />
                          ) : null}
                        </span>
                        <span className="mt-1 block font-sans text-sm text-canvas/78">
                          {item.detail}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              {market ? (
                <p className="sr-only">
                  Selected desk: {market.label}. {market.detail}
                </p>
              ) : null}
              <p className="mt-4 border-t border-canvas/15 pt-4 font-serif text-sm italic leading-relaxed text-canvas/85">
                KR carries the last mile when your buyer sits west of India.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}