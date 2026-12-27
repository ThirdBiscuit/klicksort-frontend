export const routes = {
  home: "/",
  weddings: "/weddings",
  start: "/start",
  // for the photographer
  studio: "/studio",
  emptyStudio: "/studio?state=empty",
  newEvent: "/studio/new",
  event: "/studio/event",
  emptyEvent: "/studio/event?state=empty",
  uploadingEvent: "/studio/event?state=uploading",
  buy: "/studio/buy",
  studioName: "/studio/name",
  // for the client who owns the event
  host: "/host",
  hostDoor: "/host?state=door",
  // for the guests
  guest: "/guest",
  // the characters and colours on one page. Nothing links to it
  look: "/look",
};

// Many pages can open in one of a few states, like /studio/event?state=empty.
// Later the server will know which one it is. The first state is the normal one
export function stateFrom<State extends string>(
  value: string | string[] | undefined,
  states: readonly State[],
): State {
  return states.find((state) => state === value) ?? states[0];
}
