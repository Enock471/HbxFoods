"use client";

import { getGoogleMapsEmbedSrc } from "@/lib/google-maps-embed";

type ExportLaneMapEmbedProps = {
  title?: string;
};

export function ExportLaneMapEmbed({
  title = "Google Maps — HBX Foods global offices",
}: ExportLaneMapEmbedProps) {
  const embedSrc = getGoogleMapsEmbedSrc();

  return (
    <iframe
      title={title}
      src={embedSrc}
      className="export-lane-map-surface h-full w-full border-0"
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
    />
  );
}