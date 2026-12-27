import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Corners } from "@/components/ui/corners";
import { Photo } from "@/components/ui/pictures";
import { commas } from "@/lib/math";
import { faceIn, frameAround } from "@/lib/photos";
import { routes } from "@/lib/routes";
import { EVENT, YOU } from "./sample-event";
import { Dock, EventDay, Screen, ScreenTitle, TopBar } from "./screen-parts";
import { useOneByOne } from "./use-one-by-one";

// The corners try a few faces before they stop at yours
const FACES = ["speaker", "radio:1", "cooler", "cassette", "plugboard:1", YOU];

// What you see when you open the link
export function LinkScreen({ onStart }: { onStart: () => void }) {
  const who = useOneByOne(YOU, FACES, 1200, 1150);
  const face = faceIn("group", who)!;

  return (
    <Screen>
      <TopBar>
        <EventDay />
      </TopBar>
      <div className="mx-auto mt-[30px] grid w-[min(1240px,100%-64px)] flex-1 grid-cols-[minmax(0,1.72fr)_minmax(0,1fr)] items-center gap-16 tab:mt-0 tab:flex tab:w-full tab:flex-col tab:items-stretch tab:gap-0">
        <div className="relative row-span-2 aspect-3/2 overflow-hidden rounded-[30px] tab:flex-none tab:rounded-none">
          <Photo id="group" alt="Sample group photo from the event" />
          <span
            aria-hidden="true"
            style={frameAround(face, 0.012, 0.018)}
            className="absolute transition-[left,top,width,height] duration-420 ease-out motion-reduce:transition-none"
          >
            <Corners small />
            <span className="absolute bottom-full left-1/2 flex h-8 -translate-x-1/2 -translate-y-[7px] items-center rounded-full bg-night px-[13px] text-note leading-none font-semibold whitespace-nowrap text-white">
              You?
            </span>
          </span>
        </div>
        <div className="self-end pt-[60px] tab:my-auto tab:self-stretch tab:px-5 tab:pt-5 tab:pb-3">
          <ScreenTitle className="wrap-anywhere tab:text-[60px] max-[375px]:text-[44px]!">
            {EVENT.name}
          </ScreenTitle>
          <p className="mt-3.5 text-title leading-[1.4] text-pretty text-soft">
            {commas(EVENT.photos)} photos, and you’re in here somewhere. One selfie finds yours.
          </p>
        </div>
        <Dock className="pb-[60px] tab:pt-4 tab:pb-[18px]">
          <Button variant="primary" onClick={onStart} className="w-full not-phone:min-h-[60px]">
            Find my photos
          </Button>
          <p className="mt-3.5 text-note leading-[1.4] text-pretty text-soft tab:text-center">
            We compare your selfie with these photos once and never save it. Under 18? Do this with
            a parent.{" "}
            <Link
              href={`${routes.home}#questions`}
              className="-my-[11px] inline-block rounded-md px-1 py-[11px] font-semibold text-ink underline underline-offset-4 outline-offset-4 ring-focus hover:decoration-2 hover:underline-offset-6"
            >
              Privacy
            </Link>
          </p>
        </Dock>
      </div>
    </Screen>
  );
}
