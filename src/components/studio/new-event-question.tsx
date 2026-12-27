import type { ReactNode } from "react";

const TITLE = "block text-body leading-tight font-semibold";

type Props = {
  title: string;
  optional?: boolean;
  help?: string;
  fieldId?: string; // the field that answers it, if there is just one
  children: ReactNode;
};

// One thing we ask about the new event
export function Question({ title, optional = false, help, fieldId, children }: Props) {
  const words = (
    <>
      {title} {optional && <span className="font-normal text-soft">(optional)</span>}
    </>
  );

  return (
    <div className="mt-[38px] phone:mt-8">
      {fieldId ? (
        <label htmlFor={fieldId} className={TITLE}>
          {words}
        </label>
      ) : (
        <span className={TITLE}>{words}</span>
      )}
      {help && (
        <span className="mt-1 block text-note leading-[1.38] text-pretty text-soft">{help}</span>
      )}
      {children}
    </div>
  );
}
