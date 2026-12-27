import { EVENT_IN } from "@/components/event/sample-events";
import type { PhotoId } from "@/lib/photos";

// What guests can see: the photos they are in, or all of them
export type Sees = "own" | "all";

export type HostFolder = {
  name: string;
  count: number;
  photos: PhotoId[]; // the ones on the first page
  on: boolean; // off means nobody can see this folder
  hidden: PhotoId[]; // the photos nobody can see
};

// The same event as on the photographer's page
export const { event: EVENT, photosIn: PHOTOS_IN } = EVENT_IN.open;

export const FOLDERS: HostFolder[] = EVENT.folders.map(({ name, count, photos = [] }) => ({
  name,
  count,
  photos,
  on: true,
  hidden: [],
}));
