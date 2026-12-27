import type { Metadata } from "next";
import { NewEvent } from "@/components/studio/new-event";
import { StudioHeader } from "@/components/studio/studio-header";

export const metadata: Metadata = { title: "KlickSort: a new event" };

export default function NewEventPage() {
  return (
    <>
      <StudioHeader />
      <NewEvent />
    </>
  );
}
