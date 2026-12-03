"use client";

import Link from "next/link";
import { useState } from "react";
import { Reveal } from "@/components/home/Reveal";
import { StapleCoverImage } from "@/components/home/StapleCoverImage";
import { kitchenStaples } from "@/data/kitchen-staples";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/cn";

function StaplePreviewCard({
  active,
  className,
}: {
  active: (typeof kitchenStaples)[number];
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative aspect-[3/4] overflow-hidden bg-ink ring-1 ring-gold/40",
        className,
      )}
    >
      {kitchenStaples.map((staple) => (
        <div
          key={staple.id}
          className={cn(
            "absolute inset-0 transition-opacity duration-500",
            staple.id === active.id ? "opacity-100" : "opacity-0",
          )}
        >
          <StapleCoverImage
            coverSrc={staple.coverSrc}
            fallbackSrc={staple.fallbackSrc}
            alt=""
            sizes="(min-width: 1024px) 32vw, 100vw"
            className="object-cover object-[68%_78%]"
          />
        </div>
      ))}
      <div
        aria-hidden
        className="absolute inset-0 z-[1] bg-gradient-to-t from-forest-rich/85 via-forest-rich/15 to-transparent"
      />
      <div className="absolute inset-x-0 bottom-0 z-[2] p-6 md:p-7">
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.28em] text-gold-light">
          {active.forms.join(" · ")}
        </p>
        <p className="mt-3 font-serif text-2xl text-canvas md:text-3xl">
          {active.name}
        </p>
        <p className="mt-2 max-w-sm font-sans text-sm leading-relaxed text-canvas/90">
          {active.note}
        </p>
      </div>
    </div>
  );
}

export function CalledByName() {
  const [activeId, setActiveId] = useState(kitchenStaples[0]?.id ?? "");
  const active =
    kitchenStaples.find((item) => item.id === activeId) ?? kitchenStaples[0];

  if (!active) return null;

  return (
    <section
      aria-labelledby="called-by-name-heading"
      className="relative overflow-hidden bg-canvas-muted py-20 md:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-16 font-serif text-[12rem] leading-none text-ink/[0.04] md:text-[16rem]"
      >
        07
      </div>

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-16">
          <Reveal>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.32em] text-gold">
              Asked for by name
            </p>
            <h2
              id="called-by-name-heading"
              className="mt-3 max-w-xl text-balance font-serif text-3xl tracking-tight text-ink md:text-5xl"
            >
              The lines buyers ask for by name
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-md font-sans text-base leading-relaxed text-ink-muted md:text-lg">
              Importers rarely start with a catalogue. They start with a name —
              turmeric, cumin, cardamom — and the form they need supplied.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-8 lg:hidden">
          <StaplePreviewCard
            active={active}
            className="mx-auto max-w-[11.5rem] sm:max-w-[13rem]"
          />
          <p className="mt-4 font-serif text-sm italic text-ink-muted">
            {active.latin}
          </p>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(18rem,0.85fr)] lg:items-start lg:gap-16">
          <Reveal>
            <ul className="divide-y divide-line border-y border-line">
              {kitchenStaples.map((staple, index) => {
                const selected = staple.id === active.id;
                const numeral = String(index + 1).padStart(2, "0");

                return (
                  <li key={staple.id}>
                    <Link
                      href={routes.productCategory(staple.categorySlug)}
                      className={cn(
                        "group grid grid-cols-[auto_minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-1 py-5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold md:grid-cols-[3.5rem_minmax(0,1fr)_minmax(0,11rem)_auto] md:gap-x-6 md:py-6",
                        selected ? "text-ink" : "text-ink-muted hover:text-ink",
                      )}
                      onPointerEnter={() => setActiveId(staple.id)}
                      onFocus={() => setActiveId(staple.id)}
                    >
                      <span
                        className={cn(
                          "font-sans text-xs font-semibold tracking-[0.22em]",
                          selected ? "text-gold" : "text-gold/70",
                        )}
                      >
                        {numeral}
                      </span>
                      <span className="min-w-0">
                        <span className="block font-serif text-2xl leading-tight tracking-tight md:text-3xl">
                          {staple.name}
                        </span>
                        <span className="mt-1 block font-serif text-sm italic text-ink-muted md:hidden">
                          {staple.latin}
                        </span>
                        <span className="mt-2 block font-sans text-xs uppercase tracking-[0.16em] text-gold-dark">
                          {staple.forms.join(" · ")}
                        </span>
                      </span>
                      <span className="hidden font-serif text-base italic text-ink-muted md:block">
                        {staple.latin}
                      </span>
                      <span
                        aria-hidden
                        className={cn(
                          "font-sans text-sm tracking-wide text-gold transition-transform duration-300 group-hover:translate-x-1",
                          selected ? "opacity-100" : "opacity-0 md:opacity-40",
                        )}
                      >
                        →
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal delay={0.12} className="hidden lg:block">
            <div className="sticky top-28">
              <StaplePreviewCard active={active} />
              <p className="mt-4 font-serif text-sm italic text-ink-muted">
                {active.latin}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}