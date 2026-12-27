import { Button } from "@/components/ui/button";
import { GoogleIcon } from "@/components/ui/google-icon";
import { EVENT } from "./host-event";
import { Padlock } from "./padlock";
import { Title } from "./title";

// The host signs in first. The button is only a picture of Google's, there is no real
// sign-in yet
export function Door({ onEnter }: { onEnter: () => void }) {
  return (
    <div className="grid min-h-[660px] grid-cols-2 items-center gap-[60px] tab:block tab:min-h-0">
      <div className="col-start-2">
        <Padlock open={false} label="Padlock, who stands for you, the host" />
      </div>
      <div className="col-start-1 row-start-1 mt-[26px]">
        <Title>You hold the key</Title>
        <p className="mt-4 mb-[26px] leading-[1.45] text-pretty text-soft">
          Your Studio put the {EVENT.name} photos up. You decide which ones guests can see.
        </p>
        <Button variant="outline" onClick={onEnter} className="w-full max-w-[420px]">
          <GoogleIcon />
          Continue with Google
        </Button>
        <p className="mt-4 mb-[1em] text-note leading-[1.38] text-pretty text-soft">
          Signing in keeps the choice yours, even if this link gets passed on.
        </p>
      </div>
    </div>
  );
}
