import { Button } from "@/components/ui/button";
import { Photo } from "@/components/ui/pictures";
import { Buttons, Halves, Picture, Words } from "./halves";
import { EventName, Screen, ScreenText, ScreenTitle, SoftButton, TopBar } from "./screen-parts";

// The selfie doesn't match anybody in the photos
export function NobodyScreen({
  onRetry,
  onSeeAll,
}: {
  onRetry: () => void;
  onSeeAll: () => void;
}) {
  return (
    <Screen>
      <TopBar>
        <EventName />
      </TopBar>
      <Halves>
        <Picture className="tab:px-5 tab:pt-2.5">
          <div className="w-[400px] max-w-full tab:w-[270px]">
            <Photo
              id="booth4"
              alt="The selfie you took. Sample guest: Radio, in dark sunglasses."
              className="rounded-[30px]"
            />
          </div>
        </Picture>
        <Words className="tab:pt-[26px]">
          <ScreenTitle>We couldn’t spot you</ScreenTitle>
          <ScreenText>
            Sunglasses, a mask or poor light can hide a face. Take them off, face the light and try
            again. Or you may not be in these photos.
          </ScreenText>
        </Words>
        <Buttons className="tab:pt-4 tab:pb-2">
          <Button variant="primary" onClick={onRetry} className="w-full not-phone:min-h-[60px]">
            Try again
          </Button>
          <SoftButton onClick={onSeeAll}>Look through all the photos</SoftButton>
        </Buttons>
      </Halves>
    </Screen>
  );
}
