import { AccountPicture } from "@/components/ui/pictures";
import { ThemeButton } from "@/components/ui/theme-button";

// The studio's name instead of ours: this is their client
export function HostHeader({ signedIn }: { signedIn: boolean }) {
  return (
    <header className="mx-auto flex h-[84px] w-[min(1160px,100%-64px)] items-center justify-between gap-3.5 tab:h-[66px] tab:w-auto tab:px-5">
      <span className="font-bold tracking-[-0.015em]">Your Studio</span>
      <div className="flex items-center gap-1.5">
        <ThemeButton />
        {signedIn && (
          <span role="img" aria-label="Signed in as Padlock">
            <AccountPicture who="padlock" />
          </span>
        )}
      </div>
    </header>
  );
}
