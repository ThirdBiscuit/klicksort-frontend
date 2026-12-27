"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

// The studio's name. You type it on the photo, and the chat and the phone show it too
const StudioName = createContext<[string, (name: string) => void]>(["", () => {}]);

export function StudioNameProvider({ children }: { children: ReactNode }) {
  const studioName = useState("Your Studio");
  return <StudioName value={studioName}>{children}</StudioName>;
}

export function useStudioName() {
  const [typed, setName] = useContext(StudioName);
  return { typed, setName, name: typed.trim() || "Your Studio" };
}
