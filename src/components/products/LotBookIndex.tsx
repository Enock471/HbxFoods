"use client";

import Link from "next/link";
import { Reveal } from "@/components/home/Reveal";
import { CategoryMedia } from "@/components/products/CategoryMedia";
import { heroSlides } from "@/data/heroSlides";
import { productCategories } from "@/data/product-categories";
import { contactInfo } from "@/data/contact";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/cn";

export function LotBookIndex() {
  return (
    <main className="flex-1 bg-canvas">
      <h1 className="sr-only">HBX Foods product catalogue</h1>

      <header className="border-b border-line bg-canvas-muted">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 md:grid-cols-[auto_1fr] md:px-8 md:py-20">
          <p
            aria-hidden
            className="hidden font-serif text-7xl leading-none text-gold/25 md:block md:text-8xl"
          >
            §
          </p>
          <Reveal>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.32em] text-gold">
              The lot book
            </p>
            <h2 className="mt-3 max-w-2xl font-serif text-3xl tracking-tight text-ink sm:text-4xl md:text-6xl">
              Seven export chapters
            </h2>
            <p className="mt-4 max-w-xl font-sans text-base leading-relaxed text-ink-muted md:text-lg">
              Browse by category. Each chapter opens as a folio — named lots,
              available forms, and photographs for that line.
            </p>
          </Reveal>
        </div>
      </header>

      <div className="relative">
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-5 top-0 hidden w-px bg-gold/35 md:left-8 md:block"
        />

        {productCategories.map((category, chapterIndex) => {
          const numeral = String(chapterIndex + 1).padStart(2, "0");
          const heroFallback =
            heroSlides[chapterIndex % heroSlides.length]?.src ?? heroSlides[0].src;
          const isFirst = chapterIndex === 0;

          return (
            <section
              key={category.slug}
              aria-labelledby={`chapter-${category.slug}`}
              className={cn(
                "relative border-b border-line",
                chapterIndex % 2 === 1 ? "bg-canvas-muted" : "bg-canvas",
              )}
            >
              <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:gap-10 sm:py-16 md:grid-cols-[minmax(0,1fr)_minmax(16rem,22rem)] md:items-center md:gap-16 md:px-8 md:py-24 lg:grid-cols-[1.1fr_0.9fr]">
                <Reveal delay={isFirst ? 0 : 0.05}>
                  <Link
                    href={routes.productCategory(category.slug)}
                    className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                  >
                    <div className="flex items-baseline gap-4 md:gap-6">
                      <span className="font-sans text-sm font-semibold tracking-[0.28em] text-gold">
                        {numeral}
                      </span>
                      <span
                        aria-hidden
                        className="hidden h-px flex-1 bg-gold/40 transition-colors group-hover:bg-gold md:block"
                      />
                    </div>
                    <h3
                      id={`chapter-${category.slug}`}
                      className="mt-6 font-serif text-3xl tracking-tight text-ink transition-colors group-hover:text-forest-rich sm:text-4xl md:text-5xl"
                    >
                      {category.label}
                    </h3>
                    <p className="mt-4 max-w-lg font-sans text-base leading-relaxed text-ink-muted">
                      {category.shortDescription}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 font-sans text-sm font-medium tracking-wide text-gold transition-transform duration-300 group-hover:translate-x-1">
                      Open chapter
                      <span aria-hidden>→</span>
                    </span>
                  </Link>
                </Reveal>

                <Reveal delay={0.1}>
                  <Link
                    href={routes.productCategory(category.slug)}
                    className="group block"
                    tabIndex={-1}
                    aria-hidden
                  >
                    <div className="clip-arch relative mx-auto aspect-[3/4] w-full max-w-[11.5rem] overflow-hidden bg-ink ring-1 ring-line transition-shadow duration-300 group-hover:ring-gold/50 sm:max-w-[13rem] md:mx-0 md:max-w-none md:aspect-[4/5]">
                      <CategoryMedia
                        slug={category.slug}
                        role="cover"
                        fallbackSrc={heroFallback}
                        alt=""
                        sizes="(min-width: 768px) 40vw, (min-width: 640px) 16rem, 11.5rem"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                        priority={isFirst}
                      />
                    </div>
                  </Link>
                </Reveal>
              </div>
            </section>
          );
        })}
      </div>

      <footer className="border-t border-line bg-ink py-14 text-canvas md:py-16">
        <Reveal className="mx-auto max-w-6xl px-5 md:px-8">
          <p className="font-serif text-2xl tracking-tight md:text-3xl">
            Need a line list or certificate bundle?
          </p>
          <p className="mt-3 max-w-lg font-sans text-sm leading-relaxed text-canvas/85 md:text-base">
            Use the{" "}
            <Link href={routes.contact} className="text-gold-light underline-offset-2 hover:underline">
              quote brief
            </Link>{" "}
            or write to{" "}
            <a
              href={`mailto:${contactInfo.emails[1]}`}
              className="text-gold-light underline-offset-2 hover:underline"
            >
              {contactInfo.emails[1]}
            </a>{" "}
            with category, form, volume, and destination.
          </p>
          <Link
            href={routes.contact}
            className="mt-6 inline-flex items-center justify-center rounded-sm border border-gold/60 px-6 py-3 font-sans text-sm font-semibold tracking-wide text-gold-light transition-colors hover:border-gold hover:text-canvas"
          >
            Contact HBX Foods
          </Link>
        </Reveal>
      </footer>
    </main>
  );
}