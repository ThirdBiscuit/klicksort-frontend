"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Character, frameTowards } from "@/components/ui/character";
import { Logo } from "@/components/ui/logo";
import { ThemeButton } from "@/components/ui/theme-button";
import { useLater, useReducedMotion } from "@/lib/hooks";
import { routes } from "@/lib/routes";
import { GoogleStep } from "./google-step";
import { NameStep } from "./name-step";
import { SignedPhoto } from "./signed-photo";

// The frames where Camera looks away, at you, at the photo, and at your name on it
const AWAY = 1;
const AT_YOU = 5;
const AT_PHOTO = 7;
const AT_NAME = 7.5;

export function SignUp({ firstStep }: { firstStep: "google" | "name" }) {
  const later = useLater();
  const still = useReducedMotion();
  const camera = useRef<HTMLDivElement>(null);
  const nameField = useRef<HTMLInputElement>(null);
  const flash = useRef<HTMLSpanElement>(null);
  const typing = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [step, setStep] = useState(firstStep);
  const [frame, setFrame] = useState(firstStep === "name" ? AT_PHOTO : AWAY);
  const [name, setName] = useState("");
  const [instagram, setInstagram] = useState("");
  const naming = step === "name";

  // Camera notices you
  useEffect(() => {
    if (naming) return;
    const timer = setTimeout(() => setFrame(AT_YOU), still ? 0 : 500);
    return () => clearTimeout(timer);
  }, [naming, still]);

  function follow(event: PointerEvent) {
    if (event.pointerType === "touch") return;
    const { left, width } = camera.current!.getBoundingClientRect();
    setFrame(frameTowards(event.clientX - left - width * 0.42, 460));
  }

  function goToName() {
    setStep("name");
    setFrame(AT_PHOTO);
    later(80, () => nameField.current?.focus({ preventScroll: true }));
  }

  // When you stop typing, Camera takes the picture with your name on it
  function lookAndShoot() {
    setFrame(AT_NAME);
    clearTimeout(typing.current);
    typing.current = later(550, () => {
      if (still) return;
      flash.current?.animate(
        { opacity: [0.75, 0] },
        { delay: 60, duration: 420, easing: "ease", fill: "backwards" },
      );
    });
  }

  return (
    <div onPointerMove={follow} className="relative min-h-[max(844px,100vh)]">
      <div className="absolute top-[18px] right-[max(22px,50cqw-630px)] z-5 phone:top-2 phone:right-2">
        <ThemeButton />
      </div>
      <div className="grid min-h-[900px] grid-cols-[minmax(0,46fr)_minmax(0,54fr)] tab:min-h-0 tab:grid-cols-1">
        <div className="flex flex-col pt-6 pb-10 pl-[max(32px,50cqw-620px)] tab:px-8 tab:pb-0 phone:px-[18px] phone:pt-3.5">
          <div>
            <Link
              href={routes.home}
              aria-label="KlickSort, home"
              className="inline-flex rounded-md text-[28px] leading-none outline-offset-6 ring-focus phone:py-3"
            >
              <Logo />
            </Link>
          </div>
          <main className="my-auto max-w-[470px] py-10 tab:my-0 tab:pt-[60px] tab:pb-5 phone:max-w-none phone:pt-10 phone:pb-2.5">
            {naming ? (
              <NameStep
                ref={nameField}
                name={name}
                onName={(value) => {
                  setName(value);
                  lookAndShoot();
                }}
                instagram={instagram}
                onInstagram={(value) => {
                  setInstagram(value);
                  lookAndShoot();
                }}
              />
            ) : (
              <GoogleStep onContinue={goToName} />
            )}
          </main>
        </div>

        <div className="relative tab:h-[520px] phone:h-[330px]">
          <SignedPhoto shown={naming} name={name.trim()} instagram={instagram} flash={flash} />
          <div
            ref={camera}
            className={`absolute transition-[left,top,width] duration-700 ease-out motion-reduce:transition-none ${
              naming
                ? "top-[480px] -left-[104px] w-[500px] tab:top-[300px] tab:-left-2.5 tab:w-[330px] phone:top-[188px] phone:-left-[26px] phone:w-[216px]"
                : "top-[210px] -left-5 w-[800px] tab:top-[30px] tab:left-5 tab:w-[640px] phone:top-[34px] phone:left-0 phone:w-[430px]"
            }`}
          >
            <Character name="camera" frame={frame} label="Camera, who stands for your studio" />
          </div>
        </div>
      </div>
    </div>
  );
}
