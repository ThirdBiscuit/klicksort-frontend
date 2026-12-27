import type { Metadata } from "next";
import { Host } from "@/components/host/host";
import { stateFrom } from "@/lib/routes";

export const metadata: Metadata = { title: "KlickSort: the host" };

export default async function HostPage({ searchParams }: PageProps<"/host">) {
  const { state } = await searchParams;
  const first = stateFrom(state, ["all", "own", "new", "door", "folder"]);
  return <Host key={first} state={first} />;
}
