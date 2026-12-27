"use client";

import { useState } from "react";
import { Character } from "@/components/ui/character";
import { ChoiceCard } from "@/components/ui/choice-card";

// What guests see. Padlock is open when they can see every photo
export function CoupleChoice() {
  const [onlyTheirOwn, setOnlyTheirOwn] = useState(false);

  return (
    <div className="mt-[30px] grid grid-cols-[250px_minmax(0,1fr)] items-center gap-[34px] phone:grid-cols-1 phone:gap-5">
      <Character
        name="padlockopen"
        frame={onlyTheirOwn ? 0 : 6}
        label={onlyTheirOwn ? "Padlock, shut" : "Padlock, open"}
        className="phone:w-[210px]"
      />
      <div role="radiogroup" aria-label="What guests see" className="grid gap-2.5">
        <ChoiceCard
          name="Every photo"
          help="Guests can look through all six functions."
          chosen={!onlyTheirOwn}
          onChoose={() => setOnlyTheirOwn(false)}
        />
        <ChoiceCard
          name="Only their own"
          help="Guests see the photos they’re in, nothing else."
          chosen={onlyTheirOwn}
          onChoose={() => setOnlyTheirOwn(true)}
        />
      </div>
    </div>
  );
}
