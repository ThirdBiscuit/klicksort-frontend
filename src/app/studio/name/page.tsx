import type { Metadata } from "next";
import { NameOnPhotos } from "@/components/studio/name-on-photos";
import { StudioHeader } from "@/components/studio/studio-header";
import { stateFrom } from "@/lib/routes";

export const metadata: Metadata = { title: "KlickSort: your name on photos" };

export default async function NamePage({ searchParams }: PageProps<"/studio/name">) {
  const state = stateFrom((await searchParams).state, ["words", "logo"]);

  return (
    <div className="min-h-[max(900px,100vh)]">
      <StudioHeader current="name" />
      <NameOnPhotos key={state} startWith={state} />
    </div>
  );
}
