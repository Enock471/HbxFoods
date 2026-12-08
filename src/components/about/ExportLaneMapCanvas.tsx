"use client";

import dynamic from "next/dynamic";
import { ExportLaneDeskChips } from "@/components/about/ExportLaneDeskChips";
import { ExportLaneMapEmbed } from "@/components/about/ExportLaneMapEmbed";
import {
  exportLaneHubList,
  exportLaneHubs,
} from "@/data/export-lanes";
import { getGoogleMapsApiKey } from "@/lib/google-maps-api";
import { getGoogleMyMapsEmbedSrc } from "@/lib/google-maps-embed";

const ExportLaneMapGoogle = dynamic(
  () =>
    import("@/components/about/ExportLaneMapGoogle").then(
      (mod) => mod.ExportLaneMapGoogle,
    ),
  { ssr: false, loading: () => <MapSkeleton /> },
);

function MapSkeleton() {
  return (
    <div
      aria-hidden
      className="export-lane-map-surface h-full w-full animate-pulse bg-forest-rich"
    />
  );
}

export type ExportLaneMapMode = "interactive" | "my-maps" | "embed";

export function resolveExportLaneMapMode(): ExportLaneMapMode {
  if (getGoogleMapsApiKey()) return "interactive";
  if (getGoogleMyMapsEmbedSrc()) return "my-maps";
  return "embed";
}

type ExportLaneMapCanvasProps = {
  highlightId: string | null;
  selectedId: string;
  onHubHover: (id: string | null) => void;
  onHubSelect: (id: string) => void;
};

export function ExportLaneMapCanvas({
  highlightId,
  selectedId,
  onHubHover,
  onHubSelect,
}: ExportLaneMapCanvasProps) {
  const mode = resolveExportLaneMapMode();

  if (mode === "interactive") {
    return <ExportLaneMapGoogle {...{ highlightId, selectedId, onHubHover, onHubSelect }} />;
  }

  const myMapsSrc = getGoogleMyMapsEmbedSrc();
  const selectedHub =
    exportLaneHubList.find((hub) => hub.id === selectedId) ??
    exportLaneHubs.india;

  return (
    <div className="flex h-full min-h-0 w-full flex-col">
      <div className="min-h-0 flex-1">
        {mode === "my-maps" && myMapsSrc ? (
          <iframe
            key={selectedHub.id}
            title={`HBX Foods — export lanes — ${selectedHub.label}`}
            src={`${myMapsSrc}${myMapsSrc.includes("?") ? "&" : "?"}ll=${selectedHub.lat},${selectedHub.lng}`}
            className="export-lane-map-surface h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        ) : (
          <ExportLaneMapEmbed hub={selectedHub} />
        )}
      </div>
      <ExportLaneDeskChips
        selectedId={selectedId}
        highlightId={highlightId}
        onSelect={onHubSelect}
        onHover={onHubHover}
      />
    </div>
  );
}

/** Shown in figcaption when using plain embed without API key. */
export function exportLaneMapModeHint(mode: ExportLaneMapMode): string {
  if (mode === "interactive") {
    return "Drag and zoom — gold lanes and pins stay on Mohali, the UK, USA, and UAE. Tap a pin for office details.";
  }
  if (mode === "my-maps") {
    return "Routes are drawn inside Google My Maps and move with the map. Tap a desk below for office details.";
  }
  return "Tap Mohali, UK, USA, or UAE — the map recentres on that office. For gold arc lanes while you pan, add NEXT_PUBLIC_GOOGLE_MAPS_API_KEY to .env.";
}