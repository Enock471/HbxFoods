"use client";

import { exportLaneHubList } from "@/data/export-lanes";
import { cn } from "@/lib/cn";

type ExportLaneDeskChipsProps = {
  selectedId: string;
  highlightId: string | null;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
};

export function ExportLaneDeskChips({
  selectedId,
  highlightId,
  onSelect,
  onHover,
}: ExportLaneDeskChipsProps) {
  return (
    <div
      className="flex flex-wrap justify-center gap-2 px-1 pb-2 pt-3 sm:gap-2.5"
      role="tablist"
      aria-label="Office locations"
    >
      {exportLaneHubList.map((hub) => {
        const active =
          selectedId === hub.id || highlightId === hub.id;
        return (
          <button
            key={hub.id}
            type="button"
            role="tab"
            aria-selected={selectedId === hub.id}
            onClick={() => onSelect(hub.id)}
            onMouseEnter={() => onHover(hub.id)}
            onMouseLeave={() => onHover(null)}
            onFocus={() => onHover(hub.id)}
            onBlur={() => onHover(null)}
            className={cn(
              "rounded-sm border px-3 py-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors sm:text-xs",
              active
                ? "border-gold-light bg-gold/20 text-canvas"
                : "border-gold/45 bg-forest-rich/80 text-canvas/85 hover:border-gold/70",
            )}
          >
            {hub.label}
          </button>
        );
      })}
    </div>
  );
}