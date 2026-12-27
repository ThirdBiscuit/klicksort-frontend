import { EyeSwitch } from "@/components/ui/eyes";
import { Field } from "@/components/ui/field";
import type { Rules } from "@/lib/events";

const RULES: { id: keyof Rules; name: string; help: string }[] = [
  {
    id: "everyPhoto",
    name: "Show everyone every photo",
    help: "Your host can change this later",
  },
  {
    id: "nameOnPhotos",
    name: "Put my name on saved photos",
    help: "Off means guests save the originals",
  },
  { id: "pin", name: "Ask for a 4-digit PIN", help: "Send it separately from the link" },
  {
    id: "signIn",
    name: "Ask guests to sign in with Google",
    help: "You can then download their names and emails",
  },
  {
    id: "oldSelfie",
    name: "Allow a selfie from the gallery",
    help: "Off means they take it live",
  },
];

type Props = {
  rules: Rules;
  onChange: (rules: Rules) => void;
  pin: string;
  onPinChange: (pin: string) => void;
  hasHost?: boolean; // then the host decides who sees what
};

// The switches for what guests can do at one event
export function RuleSwitches({ rules, onChange, pin, onPinChange, hasHost = false }: Props) {
  return RULES.filter(({ id }) => !(hasHost && id === "everyPhoto")).map(({ id, name, help }) => (
    <div key={id}>
      <button
        type="button"
        role="switch"
        aria-checked={rules[id]}
        onClick={() => onChange({ ...rules, [id]: !rules[id] })}
        className="flex min-h-[74px] w-full cursor-pointer items-center gap-[18px] border-t border-line py-[13px] text-left text-body leading-[1.25] font-semibold outline-offset-2 ring-focus focus-visible:rounded-[10px]"
      >
        <span className="min-w-0 flex-1">
          {name}
          <span className="mt-0.5 block text-note leading-[1.38] font-normal text-pretty text-soft">
            {help}
          </span>
        </span>
        <EyeSwitch on={rules[id]} />
      </button>
      {id === "pin" && rules.pin && (
        <label className="flex items-center gap-3.5 pb-[18px] text-note">
          <span>The PIN is</span>
          <Field
            inputMode="numeric"
            maxLength={4}
            autoComplete="off"
            value={pin}
            onChange={(event) => onPinChange(event.target.value.replace(/\D/g, ""))}
            className="min-h-12! w-[116px]! rounded-[14px]! px-4! font-bold! tracking-[0.12em] tabular-nums"
          />
        </label>
      )}
    </div>
  ));
}
