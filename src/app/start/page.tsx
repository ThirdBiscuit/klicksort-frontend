import type { Metadata } from "next";
import { SignUp } from "@/components/start/sign-up";
import { stateFrom } from "@/lib/routes";

export const metadata: Metadata = { title: "KlickSort: sign up" };

export default async function StartPage({ searchParams }: PageProps<"/start">) {
  const { state } = await searchParams;
  const step = stateFrom(state, ["google", "name"]);
  return <SignUp key={step} firstStep={step} />;
}
