"use client";

import type { ExportLaneHub } from "@/data/export-lanes";
import {
  getGoogleMapsEmbedSrc,
  getGoogleMapsEmbedSrcForHub,
} from "@/lib/google-maps-embed";

type ExportLaneMapEmbedProps = {
  title?: string;
  hub?: ExportLaneHub;
};

export function ExportLaneMapEmbed({
  title = "Google Maps — HBX Foods global offices",
  hub,
}: ExportLaneMapEmbedProps) {
  const embedSrc = hub ? getGoogleMapsEmbedSrcForHub(hub) : getGoogleMapsEmbedSrc();

  return (
    <iframe
      key={hub?.id ?? "world"}
      title={hub ? `${title} — ${hub.label}` : title}
      src={embedSrc}
      className="export-lane-map-surface h-full w-full border-0"
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
    />
  );
}