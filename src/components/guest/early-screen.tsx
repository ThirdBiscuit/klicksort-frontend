import { Button } from "@/components/ui/button";
import { Character } from "@/components/ui/character";
import { Buttons, Halves, Picture, Words } from "./halves";
import { EVENT, STUDIO } from "./sample-event";
import { EventDay, Screen, ScreenText, ScreenTitle, TopBar } from "./screen-parts";
import { useCopied } from "./use-copied";
import { useOneByOne } from "./use-one-by-one";

const LOOKING_ABOUT = [2, 8, 3, 5]; // Camera's frames. 5 is straight at you

// The studio hasn't put the photos in yet
export function EarlyScreen() {
  const frame = useOneByOne(5, LOOKING_ABOUT, 700, 1300);
  const { copied, copyLink } = useCopied();

  return (
    <Screen>
      <TopBar>
        <EventDay />
      </TopBar>
      <Halves>
        <Words className="tab:pt-10">
          <ScreenTitle>The photos aren’t up yet</ScreenTitle>
          <ScreenText>
            {STUDIO} is still working on {EVENT.name}. Open this same link again later.
          </ScreenText>
        </Words>
        <Picture>
          <Character
            name="camera"
            frame={frame}
            label="Camera, still at work"
            className="w-[440px] max-w-[92%] tab:w-[346px]"
          />
        </Picture>
        <Buttons>
          <Button variant="outline" onClick={copyLink} className="w-full not-phone:min-h-[60px]">
            {copied ? "Link copied" : "Copy the link"}
          </Button>
        </Buttons>
      </Halves>
    </Screen>
  );
}
