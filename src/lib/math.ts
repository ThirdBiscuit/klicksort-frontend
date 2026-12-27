export const clamp = (value: number, low: number, high: number) =>
  Math.max(low, Math.min(high, value));

export const mix = (a: number, b: number, t: number) => a + (b - a) * t;

// One decimal is plenty for pixels
export const round1 = (value: number) => Math.round(value * 10) / 10;

// 3840 -> "3,840"
export const commas = (value: number) =>
  String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");

// The same "random" numbers for the same seed, so a crowd looks alike on every visit
export function seededRandom(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
