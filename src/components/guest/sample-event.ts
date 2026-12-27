import { GUESTS } from "@/lib/guests";
import { photosOf, type PhotoId } from "@/lib/photos";

// The screens in the order a guest can meet them. Without a ?state= they start at the link
export const SCREENS = [
  "link",
  "early", // the photos aren't up yet
  "signin",
  "pin",
  "selfie",
  "blocked", // the browser may not use the camera
  "looking",
  "found",
  "list",
  "save",
  "photo",
  "none", // you aren't in the photos
  "closed", // everything is deleted
] as const;

export type ScreenName = (typeof SCREENS)[number];

export const STUDIO = "Your Studio";
export const EVENT = { name: "Silver jubilee", day: "20 Dec 2026", photos: 3840 };

// You are Radio
export const YOU = "radio";
export const YOUR_COUNT = GUESTS[YOU].photos;

// In audience2 a candle hides your face. Without it every row of photos is full
const YOUR_PHOTOS = photosOf(YOU)
  .map(({ id }) => id)
  .filter((id) => id !== "audience2");

export type Tab = { id: string; name: string; count: number; photos: PhotoId[] };

export const TABS: Tab[] = [
  { id: "you", name: "You", count: YOUR_COUNT, photos: YOUR_PHOTOS },
  {
    id: "all",
    name: "All photos",
    count: EVENT.photos,
    photos: [
      "group", "dance", "booth", "gate", "cake", "jump", "dinner",
      "booth3", "dj", "lawn", "speech", "chai", "award", "dance3",
    ],
  },
  {
    id: "Arrivals",
    name: "Arrivals",
    count: 412,
    photos: ["gate", "booth", "booth3", "booth2", "gate2", "arch", "arch2"],
  },
  {
    id: "On stage",
    name: "On stage",
    count: 960,
    photos: ["group", "speech", "award", "audience", "award2", "group2", "speech2", "audience2"],
  },
  {
    id: "Dinner",
    name: "Dinner",
    count: 655,
    photos: ["dinner", "cake", "lawn", "chai", "cake2", "dinner2", "lawn2", "chai2"],
  },
  {
    id: "Dance floor",
    name: "Dance floor",
    count: 1813,
    photos: ["dance", "jump", "dj", "dance3", "selfie", "dj2", "dance2", "jump2", "selfie2"],
  },
];
