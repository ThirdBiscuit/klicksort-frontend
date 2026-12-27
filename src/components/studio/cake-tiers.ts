import { SHEETS, type Arrange, type Place } from "@/lib/crowd";

// For up to this many cakes: how many stand in each row, front to back, and how big
// the front ones are, as a share of the height
const TIERS = [
  { upTo: 1, rows: [1], share: 0.56 },
  { upTo: 3, rows: [2, 1], share: 0.42 },
  { upTo: 6, rows: [3, 2, 1], share: 0.33 },
  { upTo: 12, rows: [4, 3, 3, 2], share: 0.27 },
  { upTo: 20, rows: [5, 5, 5, 5], share: 0.215 },
  { upTo: 30, rows: [6, 6, 6, 6, 6], share: 0.215 },
];

export const MOST_CAKES = 30;

// Cakes on one floor. The front row fills up first, each row from the middle out
export function cakeTiers(count: number): Arrange {
  const { rows, share } = TIERS.find(({ upTo }) => count <= upTo)!;

  return (width, height) => {
    const places: Place[] = [];
    const rowGap = width < 700 ? 0.62 : 0.72;
    let size = Math.min(height * share, width / (rows[0] * 1.7 + 0.3));
    let y = height - size * 0.36;
    let left = count;

    rows.forEach((room, row) => {
      const cakes = Math.min(room, left);
      const middle = width / 2 + (row % 2 ? size * 0.08 : 0);
      for (let i = 0; i < cakes; i++) {
        const look = (i * 2 + row) % SHEETS.cake.looks;
        const x = middle + (i - (cakes - 1) / 2) * size * 1.68;
        places.push({ kind: "cake", look, x, y, size });
      }
      left -= cakes;
      y -= size * rowGap;
      size *= 0.87;
    });
    return places;
  };
}
