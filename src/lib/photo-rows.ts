import { ratioOf, type PhotoId } from "./photos";

export type PhotoTile = { id: PhotoId; width: number; height: number };

// Puts whole photos in rows that fill the width exactly. The rows are about
// `goal` pixels high, and the last one may stay shorter than the others
export function photoRows(ids: PhotoId[], width: number, goal: number, gap: number) {
  const rows: PhotoTile[][] = [];
  let row: PhotoId[] = [];

  const heightOf = (photos: PhotoId[]) =>
    (width - gap * (photos.length - 1)) / photos.reduce((sum, id) => sum + ratioOf(id), 0);

  const close = (height: number) => {
    rows.push(
      row.map((id) => ({
        id,
        width: Math.floor(ratioOf(id) * height * 100) / 100,
        height: Math.round(height * 10) / 10,
      })),
    );
    row = [];
  };

  for (const id of ids) {
    row.push(id);
    if (heightOf(row) <= goal) close(heightOf(row));
  }
  if (row.length) {
    const height = heightOf(row);
    close(height > goal * (row.length > 1 ? 1.25 : 1.9) ? goal : height);
  }
  return rows;
}
