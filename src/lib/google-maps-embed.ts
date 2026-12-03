import { defaultGoogleMapsEmbedSrc } from "@/data/export-lanes";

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