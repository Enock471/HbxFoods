"use client";

import Link from "next/link";
import { Reveal } from "@/components/home/Reveal";
import { CategoryCoverImage } from "@/components/home/CategoryCoverImage";
import { heroSlides } from "@/data/heroSlides";
import { productCategories } from "@/data/product-categories";
import { routes } from "@/lib/routes";

export function ProductRange() {
  return (
    <section
      aria-labelledby="product-range-heading"
      className="bg-canvas py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.32em] text-gold">
            Our range
          </p>
          <h2
            id="product-range-heading"
            className="mt-3 font-serif text-3xl tracking-tight text-ink md:text-5xl"
          >
            Explore our products
          </h2>
          <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-ink-muted">
            Seven export chapters — seeds, roots, fruit, pods, blends, flours,
            and cereals. Open the lot book for named lines, forms, and
            photographs as each category is added.
          </p>
        </Reveal>

        <ul className="mt-12 grid grid-cols-2 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-4">
          {productCategories.map((category, index) => {
            const fallbackSrc =
              heroSlides[index % heroSlides.length]?.src ?? heroSlides[0].src;

            return (
              <li key={category.slug}>
                <Reveal delay={Math.min(index * 0.06, 0.3)}>
                  <article className="flex h-full flex-col">
                    <div className="clip-arch relative mx-auto aspect-[3/4] w-full max-w-[10.5rem] overflow-hidden bg-ink sm:max-w-none sm:aspect-[4/5]">
                      <CategoryCoverImage
                        slug={category.slug}
                        fallbackSrc={fallbackSrc}
                        alt={`${category.label} — ${category.shortDescription}`}
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 45vw"
                        className="object-cover"
                        priority={index < 4}
                      />
                    </div>
                    <h3 className="mt-4 font-serif text-lg text-ink sm:mt-5 sm:text-2xl">
                      {category.label}
                    </h3>
                    <p className="mt-2 flex-1 font-sans text-sm leading-relaxed text-ink-muted">
                      {category.shortDescription}
                    </p>
                    <Link
                      href={routes.productCategory(category.slug)}
                      className="mt-4 inline-flex items-center gap-2 font-sans text-sm font-medium text-gold transition-colors hover:text-gold-dark"
                    >
                      View {category.label}
                      <span aria-hidden>→</span>
                    </Link>
                  </article>
                </Reveal>
              </li>
            );
          })}
          <li>
            <Reveal delay={0.3}>
              <Link
                href={routes.products}
                className="group flex h-full flex-col"
              >
                <div className="clip-arch relative mx-auto aspect-[3/4] w-full max-w-[10.5rem] bg-gold p-[1.5px] sm:max-w-none sm:aspect-[4/5]">
                  <div className="clip-arch flex h-full w-full items-center justify-center bg-canvas px-4 text-center sm:px-6">
                    <span className="font-serif text-base leading-snug text-gold transition-colors group-hover:text-gold-dark sm:text-2xl">
                      Browse all products →
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          </li>
        </ul>
      </div>
    </section>
  );
}