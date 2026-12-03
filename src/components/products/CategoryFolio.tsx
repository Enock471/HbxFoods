"use client";

import Link from "next/link";
import { useState } from "react";
import { Reveal } from "@/components/home/Reveal";
import { CategoryMedia } from "@/components/products/CategoryMedia";
import { LotMedia } from "@/components/products/LotMedia";
import { heroSlides } from "@/data/heroSlides";
import type { ProductCategory } from "@/data/product-categories";
import { getCategoryLotBook } from "@/data/category-lots";
import { contactInfo } from "@/data/contact";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/cn";

type CategoryFolioProps = {
  category: ProductCategory;
  chapterNumeral: string;
};

function LotRegisterThumb({
  categorySlug,
  lotId,
  lotName,
  selected,
  fallbackSrc,
}: {
  categorySlug: string;
  lotId: string;
  lotName: string;
  selected: boolean;
  fallbackSrc: string;
}) {
  return (
    <span
      className={cn(
        "clip-arch relative block h-[4.25rem] w-[3.75rem] shrink-0 overflow-hidden bg-ink ring-1 transition-colors sm:h-24 sm:w-[5.5rem]",
        selected ? "ring-gold" : "ring-line",
      )}
    >
      <LotMedia
        categorySlug={categorySlug}
        lotId={lotId}
        fallbackSrc={fallbackSrc}
        alt=""
        sizes="88px"
        className="object-cover"
      />
      <span className="sr-only">{lotName}</span>
    </span>
  );
}

export function CategoryFolio({ category, chapterNumeral }: CategoryFolioProps) {
  const book = getCategoryLotBook(category.slug);
  const [activeLotId, setActiveLotId] = useState(book.lots[0]?.id ?? "");
  const activeLot =
    book.lots.find((lot) => lot.id === activeLotId) ?? book.lots[0];

  const categoryIndex = [
    "seeds",
    "roots-and-flowers",
    "fruit",
    "berries-and-pods",
    "spice-blends",
    "flours",
    "cereals",
  ].indexOf(category.slug);
  const heroFallback =
    heroSlides[Math.max(categoryIndex, 0) % heroSlides.length]?.src ??
    heroSlides[0].src;

  const enquiryHref = `${routes.contact}?category=${encodeURIComponent(category.slug)}#quote-brief`;

  return (
    <main className="flex-1 bg-canvas">
      <section className="relative isolate min-h-[min(48vh,22rem)] overflow-hidden bg-ink sm:min-h-[min(58vh,32rem)] lg:min-h-[min(70vh,40rem)]">
        <CategoryMedia
          slug={category.slug}
          role="cover"
          fallbackSrc={heroFallback}
          alt=""
          sizes="100vw"
          className="object-cover object-center"
          priority
        />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, color-mix(in srgb, var(--forest) 72%, transparent) 0%, color-mix(in srgb, var(--forest) 44%, transparent) 26%, color-mix(in srgb, var(--forest) 14%, transparent) 44%, transparent 60%), linear-gradient(to top, color-mix(in srgb, var(--forest-rich) 48%, transparent) 0%, transparent 42%)",
          }}
        />
        <div className="relative z-10 mx-auto flex h-full min-h-[inherit] max-w-6xl flex-col justify-end px-5 pb-10 pt-[var(--header-height)] md:px-8 md:pb-16">
          <Reveal>
            <Link
              href={routes.products}
              className="font-sans text-xs font-semibold uppercase tracking-[0.28em] text-gold-light transition-colors hover:text-canvas"
            >
              ← The lot book
            </Link>
            <p className="mt-6 font-sans text-xs font-semibold uppercase tracking-[0.32em] text-gold-light">
              Chapter {chapterNumeral}
            </p>
            <h1 className="mt-3 max-w-3xl font-serif text-3xl tracking-tight text-canvas sm:text-4xl md:text-6xl">
              {category.label}
            </h1>
            <p className="mt-4 max-w-xl font-sans text-base leading-relaxed text-canvas/90 md:text-lg">
              {category.shortDescription}
            </p>
            <p className="mt-4 font-sans text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Forms we hear for · {book.formsLine}
            </p>
          </Reveal>
        </div>
      </section>

      <section
        aria-labelledby="folio-register-heading"
        className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24"
      >
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(18rem,0.8fr)] lg:gap-16">
          <Reveal
            delay={0.08}
            className="order-1 lg:sticky lg:top-28 lg:order-2 lg:self-start"
          >
            <div className="clip-arch relative mx-auto aspect-[3/4] w-full max-w-[11.5rem] overflow-hidden bg-ink ring-1 ring-gold/35 sm:max-w-[13rem] md:max-w-xs lg:mx-0 lg:max-w-none lg:aspect-[4/5]">
              {book.lots.map((lot) => (
                <div
                  key={lot.id}
                  className={cn(
                    "absolute inset-0 transition-opacity duration-500",
                    lot.id === activeLot?.id ? "opacity-100" : "opacity-0",
                  )}
                >
                  <LotMedia
                    categorySlug={category.slug}
                    lotId={lot.id}
                    fallbackSrc={heroFallback}
                    alt=""
                    sizes="(min-width: 1024px) 34vw, (min-width: 640px) 20rem, 11.5rem"
                    className="object-cover object-center"
                  />
                </div>
              ))}
              <div
                aria-hidden
                className="absolute inset-0 z-[1] bg-gradient-to-t from-forest-rich/70 via-forest-rich/10 to-transparent"
              />
              {activeLot ? (
                <div className="absolute inset-x-0 bottom-0 z-[2] p-6 md:p-7">
                  <p className="font-sans text-xs font-semibold uppercase tracking-[0.24em] text-gold-light">
                    {activeLot.forms.join(" · ")}
                  </p>
                  <p className="mt-2 font-serif text-2xl text-canvas md:text-3xl">
                    {activeLot.name}
                  </p>
                  {activeLot.note ? (
                    <p className="mt-2 line-clamp-3 max-w-sm font-sans text-sm leading-relaxed text-canvas/90">
                      {activeLot.note}
                    </p>
                  ) : null}
                </div>
              ) : null}
            </div>
            <p className="mt-4 font-serif text-sm italic text-ink-muted">
              {activeLot?.latin ?? "Select a lot in the register."}
            </p>
          </Reveal>

          <div className="order-2 min-w-0 lg:order-1">
            <Reveal>
              <h2
                id="folio-register-heading"
                className="font-serif text-3xl tracking-tight text-ink md:text-4xl"
              >
                The register
              </h2>
              <p className="mt-3 max-w-lg font-sans text-sm leading-relaxed text-ink-muted md:text-base">
                <span className="lg:hidden">
                  Tap a row — the lot photograph above updates. Each line lists
                  forms and grading notes for export buyers.
                </span>
                <span className="hidden lg:inline">
                  Hover or focus a row — the arch shows that lot’s photograph,
                  name, and note. Thumbnails are a quick index.
                </span>
              </p>
            </Reveal>

            <ul className="mt-10 divide-y divide-line border-y border-line">
              {book.lots.map((lot, index) => {
                const selected = lot.id === activeLot?.id;
                return (
                  <li key={lot.id}>
                    <button
                      type="button"
                      onClick={() => setActiveLotId(lot.id)}
                      onFocus={() => setActiveLotId(lot.id)}
                      onPointerEnter={() => setActiveLotId(lot.id)}
                      className={cn(
                        "grid w-full grid-cols-[auto_1fr] gap-5 py-5 text-left transition-colors md:grid-cols-[auto_minmax(0,1fr)_minmax(6rem,0.75fr)_minmax(0,1fr)] md:items-start md:gap-6 md:py-6",
                        selected ? "bg-canvas-muted/80" : "hover:bg-canvas-muted/50",
                      )}
                    >
                      <LotRegisterThumb
                        categorySlug={category.slug}
                        lotId={lot.id}
                        lotName={lot.name}
                        selected={selected}
                        fallbackSrc={heroFallback}
                      />
                      <span className="min-w-0 md:col-span-1">
                        <span className="font-sans text-xs font-semibold tracking-[0.2em] text-gold">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="mt-1 block font-serif text-xl text-ink sm:text-2xl">
                          {lot.name}
                        </span>
                        {lot.latin ? (
                          <span className="mt-1 block font-serif text-sm italic text-ink-muted">
                            {lot.latin}
                          </span>
                        ) : null}
                      </span>
                      <span className="col-span-2 font-sans text-xs uppercase tracking-[0.16em] text-gold-dark md:col-span-1 md:pt-7">
                        {lot.forms.join(" · ")}
                      </span>
                      <span className="col-span-2 font-sans text-sm leading-relaxed text-ink-muted md:col-span-1 md:pt-6">
                        {lot.note}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <Reveal delay={0.12}>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={enquiryHref}
                  className="inline-flex items-center justify-center rounded-sm bg-gold px-6 py-3 font-sans text-sm font-semibold tracking-wide text-ink transition-colors hover:bg-gold-light"
                >
                  Request availability
                </Link>
                <a
                  href={contactInfo.whatsapp.href}
                  className="inline-flex items-center justify-center rounded-sm border border-line px-6 py-3 font-sans text-sm font-semibold tracking-wide text-ink transition-colors hover:border-gold hover:text-gold-dark"
                >
                  WhatsApp
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-gold/30 bg-forest-rich py-14 text-canvas md:py-16">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.28em] text-gold-light">
              Before dispatch
            </p>
            <p className="mt-3 max-w-2xl font-serif text-xl italic text-canvas/95 md:text-2xl">
              Graded, named, and documented — the same four stations as on our
              home page.
            </p>
            <Link
              href={routes.home}
              className="mt-6 inline-flex font-sans text-sm font-medium text-gold-light underline-offset-2 hover:underline"
            >
              Read harvest to hold on the home page
            </Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
}