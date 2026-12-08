import {
  defaultGoogleMapsEmbedSrc,
  type ExportLaneHub,
} from "@/data/export-lanes";

/** Satellite embed with Google’s red pin on the office address (no JS API). */
export function getGoogleMapsEmbedSrcForHub(
  hub: Pick<ExportLaneHub, "lat" | "lng" | "mapQuery" | "mapZoom">,
): string {
  const zoom = hub.mapZoom;
  const pin = `${hub.lat},${hub.lng}`;
  return `https://www.google.com/maps?q=${encodeURIComponent(pin)}&z=${zoom}&t=k&hl=en&output=embed`;
}

export function getGoogleMapsEmbedSrc(): string {
  const raw = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL?.trim();
  if (!raw) return defaultGoogleMapsEmbedSrc;

  const srcMatch = raw.match(/src=["']([^"']+)["']/i);
  if (srcMatch?.[1]) return srcMatch[1];

  if (raw.startsWith("https://")) return raw;

  return defaultGoogleMapsEmbedSrc;
}

/** Google My Maps embed — routes drawn in My Maps move with the map (no API key). */
export function getGoogleMyMapsEmbedSrc(): string | undefined {
  const raw = process.env.NEXT_PUBLIC_GOOGLE_MYMAPS_EMBED_URL?.trim();
  if (!raw) return undefined;

  const srcMatch = raw.match(/src=["']([^"']+)["']/i);
  if (srcMatch?.[1]) return srcMatch[1];

  return raw.startsWith("https://") ? raw : undefined;
}