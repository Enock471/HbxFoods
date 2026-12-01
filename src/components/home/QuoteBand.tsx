"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Reveal } from "@/components/home/Reveal";
import { productImageLayout } from "@/data/product-images";
import { heroSlides } from "@/data/heroSlides";
import { contactInfo } from "@/data/contact";
import { routes } from "@/lib/routes";

const quoteFallback = heroSlides[4]?.src ?? heroSlides[0].src;
const quotePreferred = productImageLayout.shared("quote-band.jpg");

export function QuoteBand() {
  const [src, setSrc] = useState(quotePreferred);

  useEffect(() => {
    setSrc(quotePreferred);
  }, []);

  return (
    <section
      aria-labelledby="quote-band-heading"
      className="relative isolate overflow-hidden py-24 md:py-32"
    >
      <Image
        src={src}
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
        onError={() => {
          if (src !== quoteFallback) setSrc(quoteFallback);
        }}
      />
      <div aria-hidden className="absolute inset-0 bg-forest-rich/82" />
      <div className="relative z-10 mx-auto max-w-3xl px-5 text-center md:px-8">
        <Reveal>
          <h2
            id="quote-band-heading"
            className="text-balance font-serif text-4xl tracking-tight text-canvas md:text-6xl"
          >
            Looking for a reliable spice and grain partner?
          </h2>
          <p className="mx-auto mt-5 max-w-xl font-sans text-base leading-relaxed text-canvas/95 md:text-lg">
            Share product, form, and destination. We reply with availability,
            lead times, and the documents you need for export.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href={routes.quoteBrief}
              className="inline-flex w-full items-center justify-center rounded-sm bg-gold px-6 py-3 font-sans text-sm font-semibold tracking-wide text-ink transition-colors hover:bg-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:w-auto"
            >
              Request a quote
            </Link>
            <a
              href={contactInfo.whatsapp.href}
              className="inline-flex w-full items-center justify-center rounded-sm border border-canvas/70 px-6 py-3 font-sans text-sm font-semibold tracking-wide text-canvas transition-colors hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:w-auto"
            >
              WhatsApp HBX Foods
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}