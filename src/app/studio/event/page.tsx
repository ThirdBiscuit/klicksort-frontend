import type { Metadata } from "next";
import { EventDetails } from "@/components/event/event-details";
import { EVENT_STATES } from "@/components/event/sample-events";
import { StudioHeader } from "@/components/studio/studio-header";
import { stateFrom } from "@/lib/routes";

export const metadata: Metadata = { title: "KlickSort: inside an event" };

export default async function EventPage({ searchParams }: PageProps<"/studio/event">) {
  const state = stateFrom((await searchParams).state, EVENT_STATES);
  const justMade = state === "empty" || state === "host";

  return (
    <div className="min-h-[max(900px,100vh)]">
      <StudioHeader current="events" eventsLeft={justMade ? 4 : 5} />
      <EventDetails key={state} state={state} />
    </div>
  );
}
