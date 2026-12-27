import type { Metadata } from "next";
import { GuestFlow } from "@/components/guest/guest-flow";
import { SCREENS, TABS } from "@/components/guest/sample-event";
import { stateFrom } from "@/lib/routes";

export const metadata: Metadata = { title: "KlickSort: a guest, on their phone" };

export default async function GuestPage({ searchParams }: PageProps<"/guest">) {
  const { state, tab } = await searchParams;
  const screen = stateFrom(state, SCREENS);
  const tabId = stateFrom(
    tab,
    TABS.map(({ id }) => id),
  );

  return <GuestFlow key={`${screen} ${tabId}`} firstScreen={screen} firstTab={tabId} />;
}
