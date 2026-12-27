import { Button } from "@/components/ui/button";
import { Character } from "@/components/ui/character";
import { Buttons, Halves, Picture, Words } from "./halves";
import { EVENT, STUDIO } from "./sample-event";
import { EventDay, Screen, ScreenText, ScreenTitle, TopBar } from "./screen-parts";

// The photos are kept for 37 days, and then they are gone
export function ClosedScreen() {
  return (
    <Screen>
      <TopBar>
        <EventDay />
      </TopBar>
      <Halves>
        <Words className="tab:pt-10">
          <ScreenTitle>The party’s over</ScreenTitle>
          <ScreenText>
            The {EVENT.name} photos were deleted on 26 January 2027. {STUDIO} may still have the
            originals.
          </ScreenText>
        </Words>
        <Picture>
          <Character
            name="chairshut"
            frame={0}
            label="One chair, left behind"
            className="w-[340px] max-w-[78%] tab:w-[286px]"
          />
        </Picture>
        <Buttons>
          <Button variant="outline" className="w-full not-phone:min-h-[60px]">
            Ask on Instagram
          </Button>
        </Buttons>
      </Halves>
    </Screen>
  );
}
