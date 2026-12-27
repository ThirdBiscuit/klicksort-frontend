import { CameraScreen } from "./camera-screen";
import { WhiteButton } from "./screen-parts";

// The browser may not use the camera, so there is only a face with its eyes shut
export function BlockedScreen({
  onRetry,
  onCancel,
}: {
  onRetry: () => void;
  onCancel: () => void;
}) {
  return (
    <CameraScreen
      title="The camera is off for this page"
      text="Turn it on in your browser’s settings, then try again."
      role="status"
      onCancel={onCancel}
      button={
        <WhiteButton onClick={onRetry} className="w-[332px] max-w-full">
          Try again
        </WhiteButton>
      }
    >
      <div
        role="img"
        aria-label="No picture"
        className="flex size-full items-center justify-center gap-11 rounded-[36px] bg-card"
      >
        <span className="h-[13px] w-[58px] rounded-full bg-rim" />
        <span className="h-[13px] w-[58px] rounded-full bg-rim" />
      </div>
    </CameraScreen>
  );
}
