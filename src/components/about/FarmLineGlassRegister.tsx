"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { Reveal } from "@/components/home/Reveal";
import { aboutImageSources } from "@/data/about-images";
import { cn } from "@/lib/cn";

export type FarmLineStation = {
  id: string;
  mark: string;
  title: string;
  copy: string;
};

type FarmLineGlassRegisterProps = {
  stations: readonly FarmLineStation[];
};

export function FarmLineGlassRegister({ stations }: FarmLineGlassRegisterProps) {
  const chain = useMemo(() => [...aboutImageSources.farmLine], []);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(0);
  }, [chain]);

  const src = index < chain.length ? chain[index] : null;

  return (
    <div className="relative mt-14 overflow-hidden rounded-sm border border-line">
      <div aria-hidden className="absolute inset-0 bg-forest-rich">
        {src ? (
          <Image
            src={src}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 72rem"
            className="object-cover object-center"
            onError={() => setIndex((current) => current + 1)}
          />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-b from-forest-rich/78 via-forest-rich/70 to-forest-rich/85" />
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-canvas/15 to-transparent" />
      </div>

      <ol className="relative z-10 flex flex-col gap-3 p-4 md:gap-4 md:p-6 lg:p-8">
        {stations.map((station, i) => (
          <li key={station.id}>
            <Reveal delay={Math.min(i * 0.06, 0.18)}>
              <div
                className={cn(
                  "grid gap-3 border border-canvas/40 bg-canvas/82 p-4 shadow-[0_8px_32px_-8px_rgb(35_59_36_/_0.32)] backdrop-blur-md md:grid-cols-[5.5rem_1fr] md:gap-6 md:p-5",
                  "supports-[backdrop-filter]:bg-canvas/74",
                )}
              >
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.28em] text-gold-dark md:pt-0.5">
                  {station.mark}
                </p>
                <div>
                  <h3 className="font-serif text-xl tracking-tight text-ink md:text-2xl">
                    {station.title}
                  </h3>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-ink-soft md:text-base">
                    {station.copy}
                  </p>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}