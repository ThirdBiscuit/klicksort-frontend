import { lifeOf, NEW_EVENT } from "@/lib/events";
import type { Guest } from "@/lib/guests";
import type { PhotoId } from "@/lib/photos";

export const EVENT_STATES = [
  "open",
  "folder",
  "empty",
  "host",
  "uploading",
  "dropped",
  "problems",
  "done",
] as const;

export type EventState = (typeof EVENT_STATES)[number];

export type Folder = {
  name: string;
  count: number;
  strip: PhotoId[]; // the first few, in one line
  photos?: PhotoId[]; // what you see inside. Only once guests can look
};

export type StudioEvent = {
  name: string;
  day: string;
  open: string; // guests can look until this day
  gone: string; // and on this day everything is deleted
  guests: number; // how many have their photos
  host?: Guest;
  sees: string; // what the host lets guests see
  folders: Folder[];
  extra: number; // how many more photos you add when all of these are in
  needYou: number; // how many files need an answer after the upload
};

const SILVER_JUBILEE: StudioEvent = {
  name: "Silver jubilee",
  day: "20 Dec 2026",
  open: "19 January",
  gone: "26 January",
  guests: 212,
  host: "padlock",
  sees: "They let guests see every photo.",
  folders: [
    {
      name: "Arrivals",
      count: 412,
      strip: ["gate", "arch", "booth", "gate2", "arch2", "booth3"],
      photos: ["gate", "booth", "arch", "booth3", "gate2", "arch2", "booth2", "booth5"],
    },
    {
      name: "On stage",
      count: 960,
      strip: ["group", "speech", "award", "audience", "award2", "group2"],
      photos: ["group", "speech", "award", "audience", "award2", "group2", "speech2", "audience2"],
    },
    {
      name: "Dinner",
      count: 655,
      strip: ["dinner", "cake", "lawn", "chai", "cake2", "dinner2"],
      photos: ["dinner", "cake", "lawn", "chai", "cake2", "dinner2", "lawn2", "chai2"],
    },
    {
      name: "Dance floor",
      count: 1813,
      strip: ["dance", "jump", "dj", "dance3", "selfie", "dj2"],
      photos: [
        "dance", "jump", "booth4", "dj", "dance3", "selfie", "dj2", "dance2", "jump2", "selfie2",
      ],
    },
  ],
  extra: 120,
  needYou: 0,
};

const YEAR_END_PARTY: StudioEvent = {
  name: "Year-end party",
  day: "23 Dec 2026",
  open: "22 January",
  gone: "29 January",
  guests: 0,
  host: "thali",
  sees: "They haven’t chosen yet, so guests see only their own photos.",
  folders: [
    { name: "Welcome", count: 540, strip: ["gate2", "booth5", "arch2", "chai2", "lawn2"] },
    { name: "Awards", count: 820, strip: ["award2", "group2", "speech2", "audience2", "award"] },
    { name: "Dinner", count: 610, strip: ["dinner2", "cake2", "lawn", "dinner", "booth2"] },
    { name: "After party", count: 1150, strip: ["dance2", "dj2", "jump2", "dance3", "selfie2"] },
  ],
  extra: 0,
  needYou: 9,
};

const { open, gone } = lifeOf(NEW_EVENT.date)!;
const [arrivals, dinner, countdown, danceFloor] = NEW_EVENT.folders;

// The one you just made
const NEW_YEARS_EVE: StudioEvent = {
  name: NEW_EVENT.name,
  day: NEW_EVENT.day,
  open,
  gone,
  guests: 0,
  sees: "Guests see only their own photos, unless a host lets them see more.",
  folders: [
    { name: arrivals, count: 430, strip: ["arch2", "booth5", "gate2", "chai2", "lawn2"] },
    { name: dinner, count: 610, strip: ["dinner2", "cake2", "lawn", "dinner", "booth2"] },
    { name: countdown, count: 380, strip: ["group2", "jump2", "audience2", "award2", "speech2"] },
    { name: danceFloor, count: 1700, strip: ["dance2", "dj2", "selfie2", "dance3", "dj"] },
  ],
  extra: 0,
  needYou: 0,
};

// The event you find in each state, and how many of its photos are in
export const EVENT_IN: Record<EventState, { event: StudioEvent; photosIn: number }> = {
  open: { event: SILVER_JUBILEE, photosIn: 3840 },
  folder: { event: SILVER_JUBILEE, photosIn: 3840 },
  empty: { event: NEW_YEARS_EVE, photosIn: 0 },
  host: { event: NEW_YEARS_EVE, photosIn: 0 },
  uploading: { event: YEAR_END_PARTY, photosIn: 2380 },
  dropped: { event: YEAR_END_PARTY, photosIn: 2380 },
  problems: { event: YEAR_END_PARTY, photosIn: 3111 },
  done: { event: YEAR_END_PARTY, photosIn: 3120 },
};
