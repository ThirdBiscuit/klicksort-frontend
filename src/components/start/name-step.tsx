import type { Ref } from "react";
import { ButtonLink } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { PageTitle } from "@/components/ui/page-title";
import { TextLink } from "@/components/ui/text-link";
import { routes } from "@/lib/routes";

const LABEL = "block text-body leading-tight font-semibold";

type Props = {
  ref: Ref<HTMLInputElement>; // the field for the name
  name: string;
  onName: (name: string) => void;
  instagram: string;
  onInstagram: (instagram: string) => void;
};

export function NameStep({ ref, name, onName, instagram, onInstagram }: Props) {
  return (
    <>
      <PageTitle>What’s your studio called?</PageTitle>
      <p className="mt-4 mb-[26px] leading-[1.45] text-pretty text-soft">
        Guests see this name on your event pages and on every photo they save.
      </p>

      <label htmlFor="studio-name" className={LABEL}>
        Studio name
      </label>
      <Field
        ref={ref}
        id="studio-name"
        maxLength={34}
        placeholder="Your Studio"
        autoComplete="organization"
        value={name}
        onChange={(event) => onName(event.target.value)}
        className="mt-2.5"
      />

      <label htmlFor="studio-instagram" className={`mt-[22px] ${LABEL}`}>
        Instagram <span className="font-normal text-soft">(optional)</span>
      </label>
      <Field
        id="studio-instagram"
        maxLength={30}
        placeholder="@yourstudio"
        autoComplete="off"
        value={instagram}
        onChange={(event) => onInstagram(event.target.value)}
        className="mt-2.5"
      />

      <div className="mt-[30px] flex flex-wrap items-center gap-x-[22px] gap-y-3">
        <ButtonLink variant="primary" href={routes.newEvent}>
          Create my first event
        </ButtonLink>
        <TextLink href={routes.emptyStudio}>Look around first</TextLink>
      </div>
    </>
  );
}
