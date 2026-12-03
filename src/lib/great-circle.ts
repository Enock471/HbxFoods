export type LatLng = { lat: number; lng: number };

const toRad = (deg: number) => (deg * Math.PI) / 180;
const toDeg = (rad: number) => (rad * 180) / Math.PI;

export function greatCirclePoints(
  start: LatLng,
  end: LatLng,
  steps = 72,
): [number, number][] {
  const φ1 = toRad(start.lat);
  const λ1 = toRad(start.lng);
  const φ2 = toRad(end.lat);
  const λ2 = toRad(end.lng);

  const sinHalfΔ = Math.sqrt(
    Math.sin((φ2 - φ1) / 2) ** 2 +
      Math.cos(φ1) * Math.cos(φ2) * Math.sin((λ2 - λ1) / 2) ** 2,
  );

  if (sinHalfΔ === 0) return [[start.lat, start.lng]];

  const Δ = 2 * Math.asin(sinHalfΔ);
  const points: [number, number][] = [];

  for (let i = 0; i <= steps; i++) {
    const f = i / steps;
    const a = Math.sin((1 - f) * Δ) / Math.sin(Δ);
    const b = Math.sin(f * Δ) / Math.sin(Δ);
    const x =
      a * Math.cos(φ1) * Math.cos(λ1) + b * Math.cos(φ2) * Math.cos(λ2);
    const y =
      a * Math.cos(φ1) * Math.sin(λ1) + b * Math.cos(φ2) * Math.sin(λ2);
    const z = a * Math.sin(φ1) + b * Math.sin(φ2);
    const φ = Math.atan2(z, Math.hypot(x, y));
    const λ = Math.atan2(y, x);
    points.push([toDeg(φ), toDeg(λ)]);
  }

  return points;
}