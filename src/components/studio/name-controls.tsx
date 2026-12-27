import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { SPOTS, type NameSpot } from "./name-spots";
import type { NameStyle } from "./name-tag";

const KINDS: { id: NameStyle["kind"]; label: string }[] = [
  { id: "words", label: "Name" },
  { id: "logo", label: "Logo" },
];

// A word on the left and what you can change on the right
const ROW =
  "grid min-h-12 grid-cols-[84px_minmax(0,1fr)] items-center gap-3.5 text-note font-semibold phone:min-h-[52px]";

type Props = {
  look: NameStyle;
  onLookChange: (look: NameStyle) => void;
  spot: NameSpot;
  onSpotChange: (spot: NameSpot) => void;
};

// Words or a logo, how big, how strong and where
export function NameControls({ look, onLookChange, spot, onSpotChange }: Props) {
  return (
    <>
      <div
        role="group"
        aria-label="Words or logo"
        className="grid grid-cols-2 gap-1 rounded-[27px] bg-quiet p-1"
      >
        {KINDS.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={id === look.kind}
            onClick={() => onLookChange({ ...look, kind: id })}
            className={`min-h-[46px] cursor-pointer rounded-full text-note leading-none font-semibold outline-offset-2 transition-[background-color] duration-140 ring-focus ${id === look.kind ? "bg-ink text-bg" : ""}`}
          >
            {label}
          </button>
        ))}
      </div>

      {look.kind === "words" ? (
        <Field
          aria-label="Studio name"
          placeholder="Your Studio"
          maxLength={34}
          spellCheck={false}
          autoComplete="off"
          value={look.name}
          onChange={(event) => onLookChange({ ...look, name: event.target.value })}
          className="mt-3.5"
        />
      ) : (
        <div className="mt-3.5 flex min-h-[58px] items-center justify-between gap-3.5">
          <span className="text-note leading-[1.38] text-pretty text-soft">
            <b className="block font-semibold text-ink">camera.png</b>
            See-through background
          </span>
          <Button variant="quiet">Replace</Button>
        </div>
      )}

      <div className="mt-3.5 mb-[26px]">
        <Slider
          label="Size"
          min={50}
          max={180}
          value={look.size}
          onChange={(size) => onLookChange({ ...look, size })}
        />
        <Slider
          label="Strength"
          min={25}
          max={100}
          value={look.strength}
          onChange={(strength) => onLookChange({ ...look, strength })}
        />
        <div className={`${ROW} mt-2`}>
          Place
          <PlacePicker spot={spot} onSpotChange={onSpotChange} />
        </div>
      </div>
    </>
  );
}

type SliderProps = {
  label: string;
  min: number;
  max: number;
  value: number;
  onChange: (value: number) => void;
};

function Slider({ label, onChange, ...range }: SliderProps) {
  return (
    <label className={ROW}>
      {label}
      <input
        type="range"
        onChange={(event) => onChange(Number(event.target.value))}
        className="h-[30px] w-full cursor-pointer accent-ink outline-offset-4 ring-focus focus-visible:rounded-lg phone:h-11"
        {...range}
      />
    </label>
  );
}

// A small photo with a dot for each spot
function PlacePicker({ spot, onSpotChange }: Pick<Props, "spot" | "onSpotChange">) {
  return (
    <div
      role="group"
      aria-label="Where it goes"
      className="relative h-[100px] w-[156px] rounded-2xl border-2 border-rim"
    >
      {SPOTS.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-label={`Put it ${option.id === "mid" ? "in the middle" : option.name}`}
          aria-pressed={option === spot}
          onClick={() => onSpotChange(option)}
          style={{ left: option.across * 102, top: option.down * 48 }}
          className="absolute flex h-12 w-[50px] cursor-pointer items-center justify-center rounded-xl -outline-offset-4 ring-focus"
        >
          <span
            className={`h-2 rounded-full transition-[width] duration-200 ${option === spot ? "w-[26px] bg-ink" : "w-2 bg-rim"}`}
          />
        </button>
      ))}
    </div>
  );
}
