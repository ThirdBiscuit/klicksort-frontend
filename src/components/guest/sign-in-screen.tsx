import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Character } from "@/components/ui/character";
import { GoogleIcon } from "@/components/ui/google-icon";
import { useLater, useReducedMotion } from "@/lib/hooks";
import { Buttons, Halves, Picture, Words } from "./halves";
import { STUDIO } from "./sample-event";
import { EventDay, Screen, ScreenText, ScreenTitle, TopBar } from "./screen-parts";

// Padlock stands at the door, and opens when you sign in
export function SignInScreen({ onDone }: { onDone: () => void }) {
  const later = useLater();
  const still = useReducedMotion();
  const [open, setOpen] = useState(false);

  function signIn() {
    setOpen(true);
    later(still ? 0 : 900, onDone);
  }

  return (
    <Screen>
      <TopBar>
        <EventDay />
      </TopBar>
      <Halves>
        <Picture className="tab:flex-1 tab:pt-3.5">
          <Character
            name="padlockopen"
            frame={open ? 6 : 0}
            label="Padlock, at the door"
            className="w-[330px] tab:w-[257px]"
          />
        </Picture>
        <Words className="tab:pt-[18px] tab:pb-2">
          <ScreenTitle>Sign in to see the photos</ScreenTitle>
          <ScreenText>{STUDIO} asked for this, and will see your name and email.</ScreenText>
        </Words>
        <Buttons>
          <Button variant="outline" onClick={signIn} className="w-full not-phone:min-h-[60px]">
            <GoogleIcon />
            Continue with Google
          </Button>
        </Buttons>
      </Halves>
    </Screen>
  );
}
