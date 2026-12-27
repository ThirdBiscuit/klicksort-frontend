import { useState } from "react";
import { EyeSwitch } from "@/components/ui/eyes";
import { Button } from "@/components/ui/button";
import type { PhotoId } from "@/lib/photos";
import { ListEnd } from "./list-end";
import { ListHeader } from "./list-header";
import { PhotoTile } from "./photo-tile";
import type { Tab } from "./sample-event";
import { SaveSheet } from "./save-sheet";
import { useRows } from "./use-rows";

type Props = {
  tab: Tab;
  onTabChange: (id: string) => void;
  framed: boolean;
  onFramedChange: (framed: boolean) => void;
  saving: boolean;
  onSavingChange: (saving: boolean) => void;
  fullSize: boolean;
  onFullSizeChange: (fullSize: boolean) => void;
  onOpenPhoto: (index: number) => void;
  onRetry: () => void;
};

export function PhotoList({
  tab,
  onTabChange,
  framed,
  onFramedChange,
  saving,
  onSavingChange,
  fullSize,
  onFullSizeChange,
  onOpenPhoto,
  onRetry,
}: Props) {
  const { photos, count } = tab;
  const yours = tab.id === "you";
  // The photos you tapped to save, or null when you aren't choosing
  const [chosen, setChosen] = useState<PhotoId[] | null>(null);
  const rows = useRows(photos);

  function choose(id: PhotoId) {
    if (!chosen) return;
    setChosen(chosen.includes(id) ? chosen.filter((other) => other !== id) : [...chosen, id]);
  }

  return (
    <div>
      <ListHeader
        tab={tab}
        chosen={chosen?.length}
        onTabChange={(id) => {
          onTabChange(id);
          setChosen(null);
        }}
        onSave={() => onSavingChange(true)}
      />
      <main className="mx-auto w-[min(1240px,100%-64px)] tab:w-full">
        <div className="flex min-h-[76px] items-center justify-between gap-3.5 tab:min-h-16 tab:px-4">
          {yours && !chosen && (
            <button
              type="button"
              role="switch"
              aria-checked={framed}
              onClick={() => onFramedChange(!framed)}
              className="flex min-h-[46px] cursor-pointer items-center gap-3 rounded-[18px] text-left leading-[1.2] font-medium -outline-offset-3 ring-focus"
            >
              <EyeSwitch on={framed} />
              Point me out
            </button>
          )}
          {!yours && !chosen && <span className="text-soft">Everyone’s photos</span>}
          {chosen && <span className="text-note text-soft">Open eyes get saved</span>}
          <Button variant="quiet" onClick={() => setChosen(chosen ? null : [])}>
            {chosen ? "Cancel" : "Choose"}
          </Button>
        </div>

        <div className="grid gap-2.5 tab:px-2 phone:gap-1.5">
          {rows.map((row) => (
            <div key={row[0].id} className="flex gap-2.5 phone:gap-1.5">
              {row.map((photo) => {
                const index = photos.indexOf(photo.id);
                return (
                  <PhotoTile
                    key={photo.id}
                    photo={photo}
                    number={index + 1}
                    framed={yours && framed}
                    chosen={chosen?.includes(photo.id)}
                    onClick={() => (chosen ? choose(photo.id) : onOpenPhoto(index))}
                  />
                );
              })}
            </div>
          ))}
        </div>

        <ListEnd yours={yours} more={count - photos.length} onRetry={onRetry} />
      </main>
      {saving && (
        <SaveSheet
          count={chosen?.length || count}
          fullSize={fullSize}
          onFullSizeChange={onFullSizeChange}
          onClose={() => onSavingChange(false)}
          onSaved={() => {
            onSavingChange(false);
            setChosen(null);
          }}
        />
      )}
    </div>
  );
}
