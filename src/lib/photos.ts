import type { CSSProperties } from "react";
import data from "@/data/photos.json";
import type { Guest } from "./guests";
import { clamp } from "./math";

export type PhotoId = keyof typeof data;

export type Box = { left: number; top: number; right: number; bottom: number };

// Each entry in the file is [who, face left, top, right, bottom, body left, top, right, bottom],
// in shares of the picture
type Entry = [string, ...number[]];

export const ratioOf = (id: PhotoId) => data[id].ratio;

export const photoSrc = (id: PhotoId, small = false) => `/img/t-${id}${small ? "-s" : ""}.webp`;

export const isIn = (id: PhotoId, guest: Guest) =>
  (data[id].guests as Entry[]).some(([who]) => who === guest);

// Not among a guest's own photos: these belong to the wedding page, and in booth4
// the face is hidden behind sunglasses
const KEPT_APART: PhotoId[] = [
  "mandap", "haldi", "haldi2", "varmala", "baraat", "reception", "sangeet", "group3", "booth4",
];

// The face of whoever is called `who` in this photo
export function faceIn(id: PhotoId, who: string): Box | null {
  const entry = (data[id].guests as Entry[]).find(([name]) => name === who);
  if (!entry) return null;
  const [, left, top, right, bottom] = entry;
  return { left, top, right, bottom };
}

export type GuestPhoto = { id: PhotoId; ratio: number; face: Box };

// The photos one guest is in, the biggest view of them first
export function photosOf(guest: Guest): GuestPhoto[] {
  return (Object.keys(data) as PhotoId[])
    .filter((id) => !KEPT_APART.includes(id))
    .flatMap((id) => {
      const entry = (data[id].guests as Entry[]).find(
        ([who, left, , right, bottom]) =>
          who === guest && left > 0.02 && right < 0.985 && bottom < 0.985,
      );
      if (!entry) return [];
      const [, left, top, right, bottom] = entry;
      const size = (right - left) * (bottom - top) * (id === "award" ? 0.9 : 1);
      return [{ id, ratio: ratioOf(id), face: { left, top, right, bottom }, size }];
    })
    .sort((a, b) => b.size - a.size);
}

const NAMES: Record<string, string> = {
  group: "A group photo on a stage",
  dinner: "Guests along a dinner table",
  award: "Three guests on a podium",
  lawn: "Guests around tables on a lawn",
  dance: "Guests on a dance floor",
  arch: "Two guests under a balloon arch",
  cake: "Guests around a cake",
  speech: "A speech to the room",
  jump: "Five guests in mid-air",
  gate: "Guests arriving at the gate",
  chai: "Guests at a tea stall",
  dj: "Guests at the DJ’s desk",
  selfie: "Friends close to the camera",
  audience: "Guests on the big stage",
  booth: "A portrait with balloons",
};

// "dance2" is another photo of the same moment as "dance"
export const photoAlt = (id: PhotoId) =>
  `Sample photo. ${NAMES[id.replace(/\d+$/, "")] ?? "Guests at the event"}`;

const percent = (share: number) => `${Math.round(share * 10000) / 100}%`;

// Puts a frame around a face, with some room in shares of the picture
export const frameAround = (face: Box, roomX: number, roomY: number): CSSProperties => ({
  left: percent(face.left - roomX),
  top: percent(face.top - roomY),
  width: percent(face.right - face.left + roomX * 2),
  height: percent(face.bottom - face.top + roomY * 2),
});

// The same for a small picture of width by height pixels. The frame is never smaller
// than `least`, or its corners would touch, and it stays inside the picture
export function smallFrameAround(
  face: Box,
  width: number,
  height: number,
  room: number,
  least: number,
): CSSProperties {
  const w = Math.max(least, (face.right - face.left) * width + room * 2);
  const h = Math.max(least, (face.bottom - face.top) * height + room * 2);
  const x = clamp(((face.left + face.right) / 2) * width - w / 2, 3, width - w - 3);
  const y = clamp(((face.top + face.bottom) / 2) * height - h / 2, 3, height - h - 3);
  return {
    left: percent(x / width),
    top: percent(y / height),
    width: percent(w / width),
    height: percent(h / height),
  };
}

export type Spot = "tl" | "tr" | "mid" | "bl" | "br";

// Where a photo is pale. A name in one of these spots is black instead of white
const PALE_SPOTS: { [id in PhotoId]?: string } = {
  arch: "tl tr mid bl br",
  arch2: "tl tr mid bl br",
  baraat: "mid",
  booth: "tl tr bl br",
  booth2: "tl tr bl br",
  booth3: "tl tr mid bl br",
  booth4: "tl tr bl br",
  booth5: "tl tr mid bl br",
  cake: "tl tr mid bl br",
  cake2: "tl tr mid bl br",
  dinner: "tl tr mid",
  dinner2: "tl tr br",
  gate: "tl tr mid bl br",
  gate2: "tl tr mid",
  group: "mid bl br",
  group2: "tr mid bl br",
  group3: "mid bl br",
  haldi: "tl tr mid bl br",
  haldi2: "tl tr mid bl br",
  jump2: "mid",
  lawn: "tl tr mid bl br",
  lawn2: "tl tr br",
  mandap: "tl tr",
  reception: "mid",
  speech2: "tl",
  varmala: "bl br",
};

// The colour and glow of the studio's name on this photo
export const nameColor = (id: PhotoId, spot: Spot) =>
  PALE_SPOTS[id]?.split(" ").includes(spot)
    ? "text-night [text-shadow:0_1px_12px_rgba(255,255,255,0.45)]"
    : "text-white [text-shadow:0_1px_12px_rgba(0,0,0,0.55)]";
