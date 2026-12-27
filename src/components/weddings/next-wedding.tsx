import { Photo } from "@/components/ui/pictures";
import { Section, SectionTitle } from "./section";
import { StartButtons } from "./start-buttons";

export function NextWedding() {
  return (
    <Section aria-label="Start">
      <div className="grid grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] items-center gap-[70px] tab:grid-cols-1 tab:gap-[34px]">
        <div className="aspect-3/2">
          <Photo
            id="reception"
            alt="Sample photo. Radio and Cassette on the sofa at their reception"
            className="rounded-[26px]"
          />
        </div>
        <div>
          <SectionTitle>Your next wedding, minus the phone calls</SectionTitle>
          <StartButtons className="mt-7" />
        </div>
      </div>
    </Section>
  );
}
