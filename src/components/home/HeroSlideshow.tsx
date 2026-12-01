"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  HERO_FOLD_MS,
  HERO_ZOOM,
  HERO_ZOOM_MS,
  heroSlides,
} from "@/data/heroSlides";
import { routes } from "@/lib/routes";
import { useNarrowViewport } from "@/lib/use-narrow-viewport";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

type Direction = 1 | -1;

const foldEase = [0.32, 0.72, 0, 1] as const;
const fadeEase = [0.22, 1, 0.36, 1] as const;

export function HeroSlideshow() {
  const reducedMotion = usePrefersReducedMotion();
  const narrow = useNarrowViewport();
  const useFadeTransition = reducedMotion || narrow;

  const [index, setIndex] = useState(0);
  const [incoming, setIncoming] = useState<number | null>(null);
  const [foldId, setFoldId] = useState(0);
  const [direction, setDirection] = useState<Direction>(1);
  const [zoomProgress, setZoomProgress] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [pageHidden, setPageHidden] = useState(false);

  const zoomRef = useRef(0);
  const indexRef = useRef(index);
  const incomingRef = useRef(incoming);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const foldScaleRef = useRef(1);
  const promotingRef = useRef(false);

  const playing =
    !reducedMotion && !userPaused && !pageHidden && incoming === null;
  const currentIndex = incoming ?? index;
  const uiSlide = heroSlides[incoming !== null ? index : currentIndex];
  const activeScale =
    incoming === null ? 1 + (HERO_ZOOM - 1) * zoomProgress : foldScaleRef.current;

  useEffect(() => {
    indexRef.current = index;
  }, [index]);

  useEffect(() => {
    incomingRef.current = incoming;
  }, [incoming]);

  useEffect(() => {
    zoomRef.current = zoomProgress;
  }, [zoomProgress]);

  useEffect(() => {
    const preload = (slideIndex: number) => {
      const slide = heroSlides[slideIndex];
      if (!slide) return;
      const img = new window.Image();
      img.decoding = "async";
      img.src = slide.src;
    };
    preload((index + 1) % heroSlides.length);
    preload((index + 2) % heroSlides.length);
    if (incoming !== null) preload(incoming);
  }, [index, incoming]);

  const beginFold = useCallback(
    (nextIndex: number, dir: Direction) => {
      const count = heroSlides.length;
      const wrapped = ((nextIndex % count) + count) % count;
      const from = incomingRef.current ?? indexRef.current;
      if (wrapped === from && incomingRef.current === null) return;

      foldScaleRef.current = 1 + (HERO_ZOOM - 1) * zoomRef.current;
      setDirection(dir);
      promotingRef.current = false;

      if (reducedMotion) {
        setIndex(wrapped);
        setIncoming(null);
        setZoomProgress(0);
        zoomRef.current = 0;
        return;
      }

      if (incomingRef.current !== null) {
        setIndex(incomingRef.current);
      }

      setIncoming(wrapped);
      setFoldId((id) => id + 1);
    },
    [reducedMotion],
  );

  const goTo = useCallback(
    (nextIndex: number, dir?: Direction) => {
      const count = heroSlides.length;
      const wrapped = ((nextIndex % count) + count) % count;
      const from = incomingRef.current ?? indexRef.current;
      if (wrapped === from && incomingRef.current === null) return;

      const nextDir: Direction =
        dir ??
        (wrapped === (from + 1) % count
          ? 1
          : wrapped === (from - 1 + count) % count
            ? -1
            : wrapped > from
              ? 1
              : -1);

      beginFold(wrapped, nextDir);
    },
    [beginFold],
  );

  const goNext = useCallback(() => {
    goTo((incomingRef.current ?? indexRef.current) + 1, 1);
  }, [goTo]);

  const goPrev = useCallback(() => {
    goTo((incomingRef.current ?? indexRef.current) - 1, -1);
  }, [goTo]);

  useEffect(() => {
    if (!playing) return;

    let frame = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const delta = now - last;
      last = now;
      const next = zoomRef.current + delta / HERO_ZOOM_MS;
      if (next >= 1) {
        zoomRef.current = 1;
        setZoomProgress(1);
        goNext();
      } else {
        zoomRef.current = next;
        setZoomProgress(next);
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, goNext]);

  useEffect(() => {
    const onVisibility = () => setPageHidden(document.hidden);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const onPointerDown = (event: React.PointerEvent<HTMLElement>) => {
    if ((event.target as HTMLElement).closest("a, button")) return;
    pointerStart.current = { x: event.clientX, y: event.clientY };
  };

  const onPointerUp = (event: React.PointerEvent<HTMLElement>) => {
    if (!pointerStart.current) return;
    const dx = event.clientX - pointerStart.current.x;
    const dy = event.clientY - pointerStart.current.y;
    pointerStart.current = null;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)) return;
    if (dx < 0) goNext();
    else goPrev();
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrev();
    }
  };

  const barFill = (barIndex: number) => {
    if (barIndex < currentIndex) return 1;
    if (barIndex === currentIndex) {
      return incoming !== null ? 1 : zoomProgress;
    }
    return 0;
  };

  const handleFoldComplete = () => {
    const target = incomingRef.current;
    if (target === null || promotingRef.current) return;
    promotingRef.current = true;
    setIndex(target);
    setZoomProgress(0);
    zoomRef.current = 0;
    requestAnimationFrame(() => {
      if (incomingRef.current === target) {
        setIncoming(null);
      }
      promotingRef.current = false;
    });
  };

  const foldOutRotate = direction > 0 ? -88 : 88;
  const foldInFrom = direction > 0 ? 72 : -72;
  const foldOriginOut = direction > 0 ? "left center" : "right center";
  const foldOriginIn = direction > 0 ? "right center" : "left center";

  const transitionMs = useFadeTransition ? 650 : HERO_FOLD_MS;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured products"
      tabIndex={0}
      className="hero-frame relative isolate min-h-[24rem] shrink-0 touch-pan-y overflow-hidden bg-ink outline-none"
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onKeyDown={onKeyDown}
    >
      <div
        className="absolute inset-0"
        style={
          useFadeTransition
            ? undefined
            : { perspective: "1400px", perspectiveOrigin: "50% 50%" }
        }
      >
        {reducedMotion ? (
          <AnimatePresence mode="sync" initial={false}>
            <motion.div
              key={heroSlides[index].id}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            >
              <HeroSlideImage slide={heroSlides[index]} priority scale={1} />
            </motion.div>
          </AnimatePresence>
        ) : incoming === null ? (
          <HeroSlideImage
            slide={heroSlides[index]}
            priority
            scale={activeScale}
          />
        ) : useFadeTransition ? (
          <>
            <motion.div
              key={`out-fade-${foldId}-${heroSlides[index].id}`}
              className="absolute inset-0 z-[1]"
              initial={{ opacity: 1, scale: foldScaleRef.current }}
              animate={{ opacity: 0, scale: foldScaleRef.current * 1.02 }}
              transition={{
                duration: transitionMs / 1000,
                ease: fadeEase,
              }}
            >
              <HeroSlideImage
                slide={heroSlides[index]}
                scale={foldScaleRef.current}
              />
            </motion.div>
            <motion.div
              key={`in-fade-${foldId}-${heroSlides[incoming].id}`}
              className="absolute inset-0 z-[2]"
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: transitionMs / 1000,
                ease: fadeEase,
              }}
              onAnimationComplete={handleFoldComplete}
            >
              <HeroSlideImage slide={heroSlides[incoming]} scale={1} />
            </motion.div>
          </>
        ) : (
          <>
            <motion.div
              key={`out-${foldId}-${heroSlides[index].id}`}
              className="absolute inset-0 z-[1] [transform-style:preserve-3d]"
              style={{ transformOrigin: foldOriginOut }}
              initial={{ rotateY: 0, opacity: 1 }}
              animate={{
                rotateY: foldOutRotate,
                opacity: 0.12,
              }}
              transition={{
                duration: transitionMs / 1000,
                ease: foldEase,
              }}
            >
              <HeroSlideImage slide={heroSlides[index]} scale={foldScaleRef.current} />
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/55 via-transparent to-canvas/10"
              />
            </motion.div>

            <motion.div
              key={`in-${foldId}-${heroSlides[incoming].id}`}
              className="absolute inset-0 z-[2] [transform-style:preserve-3d]"
              style={{ transformOrigin: foldOriginIn }}
              initial={{ rotateY: foldInFrom, opacity: 0.35 }}
              animate={{ rotateY: 0, opacity: 1 }}
              transition={{
                duration: transitionMs / 1000,
                ease: foldEase,
              }}
              onAnimationComplete={handleFoldComplete}
            >
              <HeroSlideImage slide={heroSlides[incoming]} scale={1} />
            </motion.div>
          </>
        )}
      </div>

      <div
        aria-hidden
        className="absolute inset-0 z-[3]"
        style={{
          backgroundImage:
            "linear-gradient(to right, color-mix(in srgb, var(--forest) 76%, transparent) 0%, color-mix(in srgb, var(--forest) 50%, transparent) 24%, color-mix(in srgb, var(--forest) 16%, transparent) 42%, transparent 58%)",
        }}
      />

      <div className="relative z-[4] mx-auto flex h-full w-full max-w-6xl flex-col justify-center px-5 pb-24 pt-[var(--header-height)] md:px-8 md:pb-28">
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.32em] text-gold-light md:text-sm">
          Pure · Authentic · Aromatic
        </p>
        <h1 className="mt-4 max-w-xl text-balance font-serif text-4xl leading-[1.05] tracking-tight text-canvas sm:text-5xl md:text-6xl lg:text-7xl">
          From India to the World
        </h1>
        <p className="mt-5 max-w-md font-sans text-base leading-relaxed text-canvas md:text-lg">
          Premium spices, blends and grains — sourced, graded, and prepared for
          export and wholesale supply.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link
            href={routes.products}
            className="inline-flex items-center justify-center rounded-sm bg-gold px-6 py-3 font-sans text-sm font-semibold tracking-wide text-ink transition-colors hover:bg-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            Explore Products
          </Link>
          <Link
            href={routes.quoteBrief}
            className="inline-flex items-center justify-center rounded-sm border border-canvas/70 px-6 py-3 font-sans text-sm font-semibold tracking-wide text-canvas transition-colors hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            Get a Quote
          </Link>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {uiSlide.caption}, slide {(incoming !== null ? index : currentIndex) + 1}{" "}
        of {heroSlides.length}
      </p>

      <div className="absolute inset-x-0 bottom-0 z-[4] mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 pb-5 pr-20 md:flex-row md:items-end md:justify-between md:px-8 md:pb-7 md:pr-24">
        <Link
          href={uiSlide.href}
          className="font-sans text-xs font-medium uppercase tracking-[0.22em] text-gold transition-colors hover:text-gold-light"
        >
          {uiSlide.caption}
        </Link>

        <div className="flex items-center gap-3">
          <div className="flex flex-1 items-center gap-2 md:w-64 md:flex-none">
            {heroSlides.map((slide, slideIndex) => (
              <button
                key={slide.id}
                type="button"
                aria-label={`Show slide ${slideIndex + 1}: ${slide.caption}`}
                aria-current={slideIndex === currentIndex ? "true" : undefined}
                className="h-6 flex-1"
                onClick={() => goTo(slideIndex)}
              >
                <span className="block h-0.5 overflow-hidden rounded-full bg-gold/30">
                  <span
                    className="block h-full origin-left bg-gold"
                    style={{ transform: `scaleX(${barFill(slideIndex)})` }}
                  />
                </span>
              </button>
            ))}
          </div>
          {reducedMotion ? null : (
            <button
              type="button"
              aria-label={userPaused ? "Play slideshow" : "Pause slideshow"}
              aria-pressed={userPaused}
              onClick={() => setUserPaused((prev) => !prev)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-gold/50 text-gold transition-colors hover:border-gold hover:text-gold-light"
            >
              {userPaused ? <PlayIcon /> : <PauseIcon />}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

function HeroSlideImage({
  slide,
  priority,
  scale,
}: {
  slide: (typeof heroSlides)[number];
  priority?: boolean;
  scale: number;
}) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0 origin-center will-change-transform"
        style={{ transform: `scale(${scale})` }}
      >
        <Image
          src={slide.src}
          alt={slide.alt}
          fill
          sizes="100vw"
          priority={priority}
          fetchPriority={priority ? "high" : undefined}
          className="object-cover [filter:contrast(1.05)_saturate(1.1)]"
        />
      </div>
    </div>
  );
}

function PauseIcon() {
  return (
    <svg width="10" height="12" viewBox="0 0 10 12" fill="currentColor" aria-hidden>
      <rect x="0" y="0" width="3" height="12" />
      <rect x="7" y="0" width="3" height="12" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg width="10" height="12" viewBox="0 0 10 12" fill="currentColor" aria-hidden>
      <path d="M0 0v12l10-6L0 0Z" />
    </svg>
  );
}