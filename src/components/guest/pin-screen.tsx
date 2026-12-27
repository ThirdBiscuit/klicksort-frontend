import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useLater } from "@/lib/hooks";
import { EVENT } from "./sample-event";
import { EventDay, Screen, ScreenText, ScreenTitle, TopBar } from "./screen-parts";

// Sample data: you are halfway, and every PIN but this one is right
const TYPED = ["2", "0", "", ""];
const WRONG_PIN = "0000";

export function PinScreen({ onDone }: { onDone: () => void }) {
  const later = useLater();
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const [digits, setDigits] = useState(TYPED);
  const [wrong, setWrong] = useState(false);

  const focus = (index: number) => inputs.current[index]?.focus({ preventScroll: true });

  // On a phone this would open the keyboard before you have read anything
  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) return;
    const timer = setTimeout(() => focus(TYPED.indexOf("")), 80);
    return () => clearTimeout(timer);
  }, []);

  function typeDigit(index: number, text: string) {
    // A new digit takes the place of the old one, on whichever side of it you type
    const digit = text.replace(digits[index], "").replace(/\D/g, "").slice(-1);
    const next = digits.with(index, digit);
    setDigits(next);
    setWrong(false);
    if (digit) focus(index + 1);
    if (next.every(Boolean)) later(420, () => check(next.join("")));
  }

  function check(pin: string) {
    if (pin !== WRONG_PIN) return onDone();
    setWrong(true);
    setDigits(["", "", "", ""]);
    focus(0);
  }

  // Backspace in an empty box empties the one before it
  function goBack(event: KeyboardEvent, index: number) {
    if (event.key !== "Backspace" || digits[index] || !index) return;
    setDigits(digits.with(index - 1, ""));
    focus(index - 1);
  }

  return (
    <Screen>
      <TopBar>
        <EventDay />
      </TopBar>
      <div className="m-auto w-[460px] px-5 tab:m-0 tab:w-full tab:pt-[74px]">
        <ScreenTitle>What’s the PIN?</ScreenTitle>
        <ScreenText className="mt-3.5 mb-[30px]">
          Whoever sent you the {EVENT.name} link has it.
        </ScreenText>
        <div role="group" aria-label="Four-digit PIN" className="flex gap-3">
          {digits.map((digit, i) => (
            <label
              key={i}
              className={`relative flex h-[92px] flex-1 items-center justify-center rounded-[22px] border-2 text-[44px] leading-none font-bold tabular-nums outline-offset-3 outline-red transition-[border-color] duration-160 focus-within:outline-3 ${wrong ? "border-red" : digit ? "border-ink" : "border-rim"}`}
            >
              {digit ? (
                <span aria-hidden="true">{digit}</span>
              ) : (
                <span aria-hidden="true" className="h-1.5 w-[26px] rounded-full bg-rim" />
              )}
              <input
                ref={(input) => {
                  inputs.current[i] = input;
                }}
                type="text"
                inputMode="numeric"
                autoComplete="off"
                aria-label={`Digit ${i + 1}`}
                value={digit}
                onChange={(event) => typeDigit(i, event.target.value)}
                onKeyDown={(event) => goBack(event, i)}
                className="absolute inset-0 cursor-text text-title opacity-0"
              />
            </label>
          ))}
        </div>
        <ScreenText role="status" className="mt-[18px] min-h-14">
          {wrong && "That’s not it. Have another look at the message."}
        </ScreenText>
      </div>
    </Screen>
  );
}
