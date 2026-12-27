import type { Spot } from "@/lib/photos";

// Where the name can sit: how far across the photo and how far down, from 0 to 1
export type NameSpot = { id: Spot; name: string; across: number; down: number };

export const SPOTS: NameSpot[] = [
  { id: "tl", name: "top left", across: 0, down: 0 },
  { id: "tr", name: "top right", across: 1, down: 0 },
  { id: "mid", name: "the middle", across: 0.5, down: 0.5 },
  { id: "bl", name: "bottom left", across: 0, down: 1 },
  { id: "br", name: "bottom right", across: 1, down: 1 },
];

export const FIRST_SPOT = SPOTS[4];
