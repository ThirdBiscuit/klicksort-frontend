import { useLayoutEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { ChoiceCard } from "@/components/ui/choice-card";
import { commas, round1 } from "@/lib/math";
import { ScreenText, SoftButton } from "./screen-parts";

// In megabytes
const FULL_SIZE = 5;
const SMALL_SIZE = 0.25;

function inWords(megabytes: number) {
  if (megabytes < 1) return `${megabytes * 1000} KB`;
  if (megabytes < 1000) return `${Math.round(megabytes)} MB`;
  return `${round1(megabytes / 1000)} GB`;
}

type Props = {
  count: number; // how many photos
  fullSize: boolean;
  onFullSizeChange: (fullSize: boolean) => void;
  onClose: () => void;
  onSaved: () => void;
};

// How to save the photos, on top of the list
export function SaveSheet({ count, fullSize, onFullSizeChange, onClose, onSaved }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [saving, setSaving] = useState(false);
  const close = saving ? onSaved : onClose;

  let title = count === 1 ? "Save 1 photo" : `Save ${commas(count)} photos`;
  if (saving) title = count === 1 ? "Saving your photo" : `Saving ${commas(count)} photos`;

  // The page behind it stands still. If it has a scrollbar, the room for it stays.
  // A layout effect closes the sheet while it is still on the page, and only then does
  // the browser give the focus back to the button that opened it
  useLayoutEffect(() => {
    const box = dialog.current!;
    const { style, clientWidth } = document.documentElement;
    if (clientWidth < window.innerWidth) style.scrollbarGutter = "stable";
    style.overflow = "hidden";
    box.showModal();
    box.focus();
    return () => {
      box.close();
      style.overflow = "";
      style.scrollbarGutter = "";
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      tabIndex={-1}
      aria-label={title}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      className="fixed inset-0 size-full max-h-none max-w-none items-center justify-center bg-[rgba(18,17,21,0.55)] text-ink outline-none backdrop:bg-transparent open:flex tab:items-end"
    >
      {/* What you press to close it, a layer of its own: a press that starts in the sheet and
          ends outside it is a click on the dialog, and must not close it */}
      <div onClick={close} className="absolute inset-0" />
      <div className="relative w-full max-w-[560px] rounded-[30px] bg-bg p-8 tab:rounded-b-none tab:px-5 tab:pt-[26px] tab:pb-6">
        <h2
          role="status"
          className="text-step leading-[1.08] font-bold tracking-[-0.016em] text-balance"
        >
          {title}
        </h2>
        {saving ? (
          <WhereToLook onDone={onSaved} />
        ) : (
          <>
            <div role="radiogroup" aria-label="Which size" className="mt-[18px] grid gap-2.5">
              <ChoiceCard
                name="Smaller copies"
                help={`About ${inWords(count * SMALL_SIZE)}. Quick to save and send.`}
                chosen={!fullSize}
                onChoose={() => onFullSizeChange(false)}
              />
              <ChoiceCard
                name="Full size"
                help={`About ${inWords(count * FULL_SIZE)}${count > 5 ? ", so use Wi-Fi" : ""}. Best for printing.`}
                chosen={fullSize}
                onChoose={() => onFullSizeChange(true)}
              />
            </div>
            <Button
              variant="primary"
              onClick={() => setSaving(true)}
              className="mt-[18px] w-full not-phone:min-h-[60px]"
            >
              Save
            </Button>
            <SoftButton onClick={onClose}>Cancel</SoftButton>
          </>
        )}
      </div>
    </dialog>
  );
}

function WhereToLook({ onDone }: { onDone: () => void }) {
  return (
    <>
      <ScreenText>
        You get one ZIP file. When it’s done, this is where to look.
      </ScreenText>
      <div className="mt-5 mb-[22px] grid gap-3.5 leading-[1.35]">
        <Place on="On a computer" at="Open your Downloads folder." className="tab:hidden" />
        <Place on="On Android" at="Open Files, then Downloads." className="not-tab:hidden" />
        <Place
          on="On an iPhone"
          at="Open the Files app, then Downloads."
          className="not-tab:hidden"
        />
      </div>
      <Button variant="outline" onClick={onDone} className="w-full not-phone:min-h-[60px]">
        Done
      </Button>
    </>
  );
}

function Place({ on, at, className }: { on: string; at: string; className: string }) {
  return (
    <p className={className}>
      <b className="font-bold">{on}</b>
      <span className="block text-soft">{at}</span>
    </p>
  );
}
