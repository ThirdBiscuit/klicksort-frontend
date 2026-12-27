import type { MouseEvent } from "react";
import { Button } from "@/components/ui/button";
import type { Crowd } from "@/lib/crowd";
import { useLater } from "@/lib/hooks";
import { commas } from "@/lib/math";
import { pointOn, useParty } from "@/lib/party";
import { FoundPhoto } from "./found-photo";
import { EVENT, YOUR_COUNT } from "./sample-event";
import {
  Dock,
  EventName,
  Screen,
  ScreenText,
  ScreenTitle,
  SoftButton,
  TopBar,
} from "./screen-parts";
import { PARTY_KINDS, yourParty } from "./your-party";

type Props = {
  found: boolean;
  onFound: () => void;
  onOpenPhoto: () => void;
  onSeePhotos: () => void;
  onRetry: () => void;
};

// The party looks around for you, with your selfie above it. Then your best photo takes
// the place of the selfie, and everybody turns to you
export function FoundScreen({ found, onFound, onOpenPhoto, onSeePhotos, onRetry }: Props) {
  const later = useLater();
  const { canvas, crowd } = useParty({
    arrange: yourParty,
    kinds: PARTY_KINDS,
    view: 700,
    sharp: true,
    onReady: start,
  });

  function start(party: Crowd) {
    party.look("party", true);
    if (found) {
      later(250, () => cheer(party));
      return;
    }
    party.lookAround(true);
    later(2600, () => {
      onFound();
      cheer(party);
    });
  }

  function cheer(party: Crowd) {
    const you = party.members.find(({ star }) => star)!;
    party.lookAround(false);
    party.look({ member: you });
    party.hop(you, 3.3, 420);
    later(1250, () => party.hopAll(2.3, 0.42));
  }

  function poke(event: MouseEvent) {
    const { x, y } = pointOn(event);
    const guest = crowd.current?.memberAt(x, y, 40);
    if (guest) crowd.current?.hop(guest, 2.7);
  }

  return (
    <Screen>
      <TopBar>
        <EventName />
      </TopBar>
      <div className="grid flex-1 grid-cols-[400px_minmax(0,1fr)] grid-rows-[1fr_1.15fr] gap-x-[60px] px-[max(32px,50cqw-620px)] tab:flex tab:flex-col tab:px-0">
        <div role="status" className="self-end tab:self-stretch tab:px-5 tab:pt-4">
          <ScreenTitle>{found ? "Found you" : "Looking for you"}</ScreenTitle>
          <ScreenText className="mt-2.5">
            {found
              ? `You’re in ${YOUR_COUNT} of the ${commas(EVENT.photos)} photos.`
              : "This takes a moment."}
          </ScreenText>
        </div>
        <div className="col-start-2 row-span-2 row-start-1 flex min-w-0 flex-col tab:flex-1">
          <FoundPhoto found={found} onOpen={onOpenPhoto} />
          <div className="relative flex-1 tab:min-h-[262px]">
            <canvas
              ref={canvas}
              role="img"
              aria-label={
                found
                  ? "The other guests, all turned to Radio, who hops for joy"
                  : "Guests looking around for you"
              }
              onClick={poke}
              className="absolute inset-0 block size-full cursor-pointer"
            />
          </div>
        </div>
        <Dock
          className={`pt-[26px] transition-opacity duration-300 ease-[ease] tab:pt-3.5 tab:pb-2 ${found ? "" : "opacity-0"}`}
        >
          <Button
            variant="primary"
            disabled={!found}
            onClick={onSeePhotos}
            className="w-full not-phone:min-h-[60px]"
          >
            See your {YOUR_COUNT} photos
          </Button>
          <SoftButton disabled={!found} onClick={onRetry}>
            Not you? Take the selfie again
          </SoftButton>
        </Dock>
      </div>
    </Screen>
  );
}
