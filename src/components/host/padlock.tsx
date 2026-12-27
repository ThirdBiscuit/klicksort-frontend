import { Character } from "@/components/ui/character";

type Props = {
  open: boolean;
  jumping?: boolean;
  label: string;
};

// Padlock stands for the host. It is open when guests can see every photo
export function Padlock({ open, jumping = false, label }: Props) {
  return (
    <div
      className={`mx-auto w-[500px] max-w-full transition-transform duration-240 ease-out motion-reduce:translate-none tab:mt-1.5 tab:w-[300px] ${jumping ? "-translate-y-4" : ""}`}
    >
      <Character name="padlockopen" frame={open ? 6 : 0} label={label} />
    </div>
  );
}
