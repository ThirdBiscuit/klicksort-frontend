import { useState } from "react";
import { TextButton } from "@/components/ui/text-link";
import { describeRules, type Rules } from "@/lib/events";
import { RuleSwitches } from "./rule-switches";

type Props = { rules: Rules; onChange: (rules: Rules) => void };

// What guests can do, in a few sentences. "Change" opens the switches
export function GuestRules({ rules, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const [pin, setPin] = useState("2046");

  return (
    <div className="mt-3 rounded-[22px] bg-panel px-6 py-5 phone:px-[18px] phone:py-4">
      <div className="flex items-center justify-between gap-[18px]">
        <p role="status" className="leading-[1.42] text-pretty">
          {describeRules(rules, false)}
        </p>
        <TextButton aria-expanded={open} onClick={() => setOpen(!open)} className="flex-none">
          {open ? "Done" : "Change"}
        </TextButton>
      </div>
      {open && (
        <div className="mt-3.5">
          <RuleSwitches rules={rules} onChange={onChange} pin={pin} onPinChange={setPin} />
        </div>
      )}
    </div>
  );
}
