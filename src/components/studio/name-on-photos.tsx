"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { EyeSwitch } from "@/components/ui/eyes";
import { Field } from "@/components/ui/field";
import { PageTitle } from "@/components/ui/page-title";
import { useLater } from "@/lib/hooks";
import { NameControls } from "./name-controls";
import { NamePreview } from "./name-preview";
import { FIRST_SPOT } from "./name-spots";
import type { NameStyle } from "./name-tag";

const LINKS = [
  { name: "Instagram", example: "@yourstudio" },
  { name: "Website", example: "yourstudio.in" },
  { name: "Phone", example: "With country code" },
];

// The studio's name or logo, and where it goes on the photos
export function NameOnPhotos({ startWith }: { startWith: NameStyle["kind"] }) {
  const later = useLater();
  const [look, setLook] = useState<NameStyle>({
    kind: startWith,
    name: "Your Studio",
    size: 100,
    strength: 100,
  });
  const [spot, setSpot] = useState(FIRST_SPOT);
  const [on, setOn] = useState(true);
  const [saved, setSaved] = useState(false);

  function save() {
    setSaved(true);
    later(2000, () => setSaved(false));
  }

  return (
    <main className="wrap pt-11 pb-[90px] phone:pt-7 phone:pb-[70px]">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3.5">
        <div>
          <PageTitle>Your name on photos</PageTitle>
          <p className="mt-2.5 text-note leading-[1.35] text-pretty text-soft">
            It goes on every photo a guest saves or forwards.
          </p>
        </div>
        <Button variant="primary" onClick={save} className="phone:hidden">
          {saved ? "Saved" : "Save"}
        </Button>
      </div>

      <div className="mt-[30px] grid grid-cols-[minmax(0,1fr)_380px] items-start gap-14 tab:grid-cols-1 tab:gap-[34px]">
        <NamePreview look={look} spot={spot} onSpotChange={setSpot} />
        <div>
          <NameControls look={look} onLookChange={setLook} spot={spot} onSpotChange={setSpot} />
          <div className="border-t border-line py-[26px]">
            <button
              type="button"
              role="switch"
              aria-checked={on}
              onClick={() => setOn(!on)}
              className="flex min-h-14 w-full cursor-pointer items-center gap-[18px] text-left leading-[1.25] font-semibold outline-offset-2 ring-focus focus-visible:rounded-[10px]"
            >
              <span className="min-w-0 flex-1">
                On for every new event
                <span className="mt-1 block text-note leading-[1.38] font-normal text-pretty text-soft">
                  You can turn it off for one event, inside that event.
                </span>
              </span>
              <EyeSwitch on={on} />
            </button>
          </div>
          <div className="border-t border-line py-[26px]">
            <h2 className="leading-[1.25] font-semibold">Your links</h2>
            <p className="mt-1 mb-[1em] text-note leading-[1.38] text-pretty text-soft">
              Guests see these under their photos.
            </p>
            <div className="grid gap-2.5">
              {LINKS.map(({ name, example }) => (
                <label
                  key={name}
                  className="grid grid-cols-[92px_minmax(0,1fr)] items-center gap-3 text-note font-semibold"
                >
                  {name}
                  <Field placeholder={example} autoComplete="off" className="min-h-[52px]!" />
                </label>
              ))}
            </div>
          </div>
          <Button variant="primary" onClick={save} className="mt-1 w-full not-phone:hidden">
            {saved ? "Saved" : "Save"}
          </Button>
        </div>
      </div>
    </main>
  );
}
