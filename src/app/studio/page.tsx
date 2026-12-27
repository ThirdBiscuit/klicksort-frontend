import type { Metadata } from "next";
import { EmptyStudio } from "@/components/studio/empty-studio";
import { StudioHeader } from "@/components/studio/studio-header";
import { YourEvents } from "@/components/studio/your-events";
import { stateFrom } from "@/lib/routes";

export const metadata: Metadata = { title: "KlickSort: your events" };

export default async function StudioPage({ searchParams }: PageProps<"/studio">) {
  const { state } = await searchParams;
  const empty = stateFrom(state, ["full", "empty"]) === "empty";

  return (
    <div className="min-h-[max(900px,100vh)]">
      <StudioHeader current="events" eventsLeft={empty ? 0 : 5} />
      {empty ? <EmptyStudio /> : <YourEvents />}
    </div>
  );
}
