import { Button } from "@/components/ui/button";
import { commas } from "@/lib/math";
import { TABS, YOUR_COUNT, type Tab } from "./sample-event";

type Props = {
  tab: Tab;
  chosen?: number; // how many photos you tapped, when you are choosing
  onTabChange: (id: string) => void;
  onSave: () => void;
};

// The bar that stays on top of the photos
export function ListHeader({ tab, chosen, onTabChange, onSave }: Props) {
  const yours = tab.id === "you";
  const choosing = chosen !== undefined;

  let title = yours ? `${YOUR_COUNT} photos of you` : tab.name;
  let note = yours ? "Save them by 26 January." : `${commas(tab.count)} photos`;
  let save = "Save all";
  if (choosing) {
    title = chosen ? `${chosen} chosen` : "Tap the ones you want";
    note = "Open eyes get saved";
    save = chosen ? `Save ${chosen}` : "Save";
  }

  return (
    <div className="sticky top-0 z-4 border-b border-line bg-bg">
      <div className="mx-auto w-[min(1240px,100%-64px)] tab:w-full">
        <header className="flex h-[104px] items-center justify-between gap-3.5 tab:h-[78px] tab:px-5">
          <div className="min-w-0">
            <h1
              role="status"
              className="line-clamp-2 text-[44px] leading-[1.16] font-bold tracking-[-0.022em] wrap-anywhere tab:text-title tab:tracking-[-0.015em]"
            >
              {title}
            </h1>
            <span className="mt-1.5 block text-[18px] leading-[1.25] text-soft tab:mt-0.5 tab:text-note">
              {note}
            </span>
          </div>
          {(yours || choosing) && (
            <Button
              variant="primarySmall"
              disabled={chosen === 0}
              onClick={onSave}
              className="disabled:opacity-45"
            >
              {save}
            </Button>
          )}
        </header>
        <div
          role="group"
          aria-label="Which photos"
          className="no-scrollbar flex gap-2 overflow-x-auto pt-3.5 pb-5 tab:px-5 tab:pt-1 tab:pb-3.5"
        >
          {TABS.map(({ id, name }) => (
            <button
              key={id}
              type="button"
              aria-pressed={id === tab.id}
              onClick={() => onTabChange(id)}
              className={`min-h-[46px] flex-none cursor-pointer rounded-full px-[18px] text-note leading-none font-semibold whitespace-nowrap outline-offset-2 transition-colors duration-140 ring-focus ${id === tab.id ? "bg-ink text-bg" : "bg-quiet text-ink"}`}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
