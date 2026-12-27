import { Faq } from "@/components/site/faq";
import { Section, SectionTitle } from "./section";

const FAQ = [
  {
    question: "Does Dadi ji need an app?",
    answer:
      "No. The link opens in the phone’s browser. She takes one selfie and her photos come up.",
  },
  {
    question: "Can one selfie find the haldi and the reception?",
    answer:
      "Yes. It looks through every function you’ve uploaded. Photos you add later turn up the next time a guest takes a selfie.",
  },
  {
    question: "What about heavy make-up or a ghoonghat?",
    answer:
      "It can miss a covered face. The guest can take another selfie, or look through all the photos if the couple allows it.",
  },
  {
    question: "Can the couple keep some photos private?",
    answer:
      "Yes. They can keep a whole function to themselves or hide single photos, from their own link.",
  },
  {
    question: "How long do guests have?",
    answer:
      "30 days to look and save, then 7 more days to save. After that every photo and all the face data is deleted. Another 30 days costs ₹149.",
  },
  {
    question: "Whose name is on the photos?",
    answer:
      "Yours. It goes on every photo a guest saves, where you want it. You can also turn it off for one wedding.",
  },
];

export function Questions() {
  return (
    <Section id="questions" aria-label="Questions">
      <div className="grid grid-cols-[minmax(0,420px)_minmax(0,1fr)] items-start gap-[90px] tab:grid-cols-1 tab:gap-[30px]">
        <SectionTitle className="text-[56px]! phone:text-[44px]!">What families ask</SectionTitle>
        <Faq questions={FAQ} rowHeight="phone:min-h-[66px]" />
      </div>
    </Section>
  );
}
