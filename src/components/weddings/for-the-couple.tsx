import { QrCode } from "@/components/ui/qr-code";
import { CoupleChoice } from "./couple-choice";
import { Paragraph, Section, SmallTitle } from "./section";

export function ForTheCouple() {
  return (
    <Section id="couple" aria-label="For the couple">
      <div className="grid grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] items-start gap-[100px] tab:grid-cols-1 tab:gap-20">
        <div>
          <SmallTitle>The couple decides who sees what</SmallTitle>
          <CoupleChoice />
          <Paragraph className="mt-6 max-w-[560px]">
            They get a link of their own. They can keep a whole function to themselves, or hide a
            single photo.
          </Paragraph>
        </div>
        <div>
          <SmallTitle>Put the code at the gate</SmallTitle>
          <Paragraph className="mt-4 mb-[26px]">
            Print it for the entrance, the stage and the dinner tables. Guests scan it that night
            and come back when the photos are up.
          </Paragraph>
          <span className="inline-block rounded-[18px] ring-1 ring-line">
            <QrCode className="size-[236px]" />
          </span>
        </div>
      </div>
    </Section>
  );
}
