export function exportLaneMarkerIconUrl(active: boolean): string {
  const stroke = active ? "#e8c882" : "#a87a35";
  const strokeW = active ? 3 : 2;
  const outerR = active ? 22 : 18;
  const innerR = active ? 6 : 4;
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="56" viewBox="0 0 48 56">
      <circle cx="24" cy="22" r="${outerR}" fill="#154726" fill-opacity="0.92" stroke="${stroke}" stroke-width="${strokeW}"/>
      <circle cx="24" cy="22" r="${innerR}" fill="#c6a15a"/>
    </svg>
  `.trim();

  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}