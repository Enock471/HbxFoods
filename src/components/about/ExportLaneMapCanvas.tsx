"use client";

import dynamic from "next/dynamic";
import { ExportLaneDeskChips } from "@/components/about/ExportLaneDeskChips";
import { ExportLaneMapEmbed } from "@/components/about/ExportLaneMapEmbed";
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

  return (
    <div className="flex h-full min-h-0 w-full flex-col">
      <div className="min-h-0 flex-1">
        {mode === "my-maps" && myMapsSrc ? (
          <iframe
            title="HBX Foods — export lanes (Google My Maps)"
            src={myMapsSrc}
            className="export-lane-map-surface h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        ) : (
          <ExportLaneMapEmbed />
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
  return "Plain embed map (no billing). For gold lanes that stay on each country while you pan, add NEXT_PUBLIC_GOOGLE_MAPS_API_KEY to .env — same satellite as this embed.";
}