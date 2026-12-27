import type { ReactNode } from "react";
import { Buttons, Halves, Picture, Words } from "./halves";
import { EVENT } from "./sample-event";
import { BarButton, Screen, ScreenTitle, TopBar } from "./screen-parts";

type Props = {
  title: string;
  text: string;
  role?: string;
  onCancel: () => void;
  button: ReactNode;
  children: ReactNode; // what the camera sees
};

// The dark screen for the selfie, with or without a camera
export function CameraScreen({ title, text, role, onCancel, button, children }: Props) {
  return (
    <Screen dark>
      <TopBar title={EVENT.name}>
        <BarButton onClick={onCancel}>Cancel</BarButton>
      </TopBar>
      <Halves>
        <Words
          role={role}
          className="text-balance tab:pt-[22px] tab:text-center max-[375px]:pt-1!"
        >
          <ScreenTitle className="tab:text-[36px] tab:leading-[1.05] tab:tracking-[-0.02em]">
            {title}
          </ScreenTitle>
          <p className="mt-3.5 text-title leading-[1.4] text-soft tab:mt-2 tab:text-body tab:leading-[1.35]">
            {text}
          </p>
        </Words>
        <Picture className="tab:flex-1 tab:pt-[22px] tab:pb-3.5 max-[375px]:pt-3.5! max-[375px]:pb-1.5!">
          <div className="relative h-[500px] w-[400px] tab:h-[415px] tab:w-[332px] max-[375px]:h-[300px]! max-[375px]:w-60!">
            {children}
          </div>
        </Picture>
        <Buttons className="flex tab:justify-center tab:pt-2.5 tab:pb-7">{button}</Buttons>
      </Halves>
    </Screen>
  );
}
