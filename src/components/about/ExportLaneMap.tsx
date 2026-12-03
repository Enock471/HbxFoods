"use client";

import { useId, useState } from "react";
import { Reveal } from "@/components/home/Reveal";
import {
  ExportLaneMapCanvas,
  exportLaneMapModeHint,
  resolveExportLaneMapMode,
} from "@/components/about/ExportLaneMapCanvas";
import {
  exportLaneCaption,
  exportLaneHubList,
  exportLaneHubs,
} from "@/data/export-lanes";
import { cn } from "@/lib/cn";

type ExportLaneMapProps = {
  className?: string;
};

export function ExportLaneMap({ className }: ExportLaneMapProps) {
  const [selectedId, setSelectedId] = useState<string>(exportLaneHubs.india.id);
  const [highlightId, setHighlightId] = useState<string | null>(null);
  const titleId = useId();
  const mapMode = resolveExportLaneMapMode();

  const desk =
    exportLaneHubList.find((hub) => hub.id === selectedId) ??
    exportLaneHubs.india;

  return (
    <section
      aria-labelledby={titleId}
      className={cn("scroll-mt-24 py-10 md:py-16", className)}
    >
      <Reveal>
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.32em] text-gold">
          {exportLaneCaption.eyebrow}
        </p>
        <h2
          id={titleId}
          className="mt-2 max-w-2xl font-serif text-2xl tracking-tight text-ink sm:text-3xl md:text-4xl"
        >
          {exportLaneCaption.title}
        </h2>
        <p className="mt-3 max-w-xl font-sans text-sm leading-relaxed text-ink-muted sm:text-base">
          {exportLaneCaption.lead}
        </p>
      </Reveal>

      <Reveal delay={0.08} className="mt-8 md:mt-10">
        <div className="export-lane-map relative overflow-hidden rounded-sm border-2 border-gold/55 bg-forest-rich p-2 shadow-[inset_0_0_0_1px_rgb(168_122_53_/_0.35)] sm:p-3 md:p-4">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-2 z-[500] rounded-sm border border-gold/25 sm:inset-3 md:inset-4"
          />

          <figure className="relative w-full">
            <div className="relative z-0 h-[52vw] min-h-[240px] w-full overflow-hidden rounded-sm sm:h-[min(70vw,480px)] sm:min-h-[320px] md:min-h-[420px]">
              <ExportLaneMapCanvas
                highlightId={highlightId}
                selectedId={selectedId}
                onHubHover={setHighlightId}
                onHubSelect={setSelectedId}
              />
              {mapMode === "interactive" ? (
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 z-[10] rounded-sm shadow-[inset_0_0_60px_rgb(15_40_25_/_0.35)]"
                />
              ) : null}
            </div>

            <figcaption className="mt-4 border-t border-gold/30 px-1 pt-4 sm:mt-5 sm:px-2 md:px-4">
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light sm:text-xs sm:tracking-[0.22em]">
                {desk.region}
              </p>
              <p className="mt-1.5 font-serif text-xl text-canvas sm:mt-2 sm:text-2xl md:text-3xl">
                {desk.label}
              </p>
              <p className="mt-1 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-canvas/75 sm:text-xs">
                {desk.officeTitle}
              </p>
              <address className="mt-2 max-w-xl not-italic font-sans text-sm leading-relaxed text-canvas/90">
                {desk.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              {"phones" in desk && desk.phones && desk.phones.length > 0 ? (
                <ul className="mt-2 space-y-1 font-sans text-sm text-canvas/85 sm:mt-3">
                  {desk.phones.map((phone: string) => (
                    <li key={phone}>
                      <a
                        href={`tel:${phone.replace(/\s|[()\-]/g, "")}`}
                        className="text-gold-light underline-offset-2 hover:underline"
                      >
                        {phone}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
              <p className="mt-2 max-w-2xl font-sans text-sm leading-relaxed text-canvas/80 sm:mt-3">
                {desk.detail}
              </p>
              <p className="mt-2 font-sans text-[11px] leading-relaxed text-canvas/65 sm:mt-3 sm:text-xs">
                {exportLaneMapModeHint(mapMode)}
              </p>
            </figcaption>
          </figure>
        </div>
      </Reveal>
    </section>
  );
}