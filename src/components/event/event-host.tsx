import { useRef, useState, type FormEvent, type RefObject } from "react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { AccountPicture } from "@/components/ui/pictures";
import { TextButton, TextLink } from "@/components/ui/text-link";
import { GUESTS, type Guest } from "@/lib/guests";
import { useLater } from "@/lib/hooks";
import { routes } from "@/lib/routes";
import { PartHelp, PartTitle } from "./side-texts";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Props = {
  host?: Guest;
  sees: string; // what the host lets guests see
  startAsking: boolean; // opens with the field for the email address
};

// The client who decides who sees what. They get a link of their own
export function EventHost({ host, sees, startAsking }: Props) {
  const later = useLater();
  const field = useRef<HTMLInputElement>(null);
  const change = useRef<HTMLButtonElement>(null);
  const [asking, setAsking] = useState(startAsking);
  const [email, setEmail] = useState("");
  const [wrong, setWrong] = useState(false);
  const [sentTo, setSentTo] = useState("");

  const name = host && GUESTS[host].name;
  const hadHost = Boolean(name || sentTo);

  let title = "No host yet";
  if (name) title = `${name} is the host`;
  if (sentTo) title = "Link sent";

  let help = sees;
  if (sentTo) {
    help = `It’s on its way to ${sentTo}. They sign in with Google and decide who sees what.`;
  }
  if (asking) {
    help =
      name && !sentTo
        ? `${name}’s link stops working, and the new host decides who sees what.`
        : "Your client gets a private page and decides who sees what.";
    help += " Until they do, guests see only their own photos.";
  }

  // The button and the field take each other's place, so the focus moves along
  const focus = (element: RefObject<HTMLElement | null>) =>
    later(60, () => element.current?.focus({ preventScroll: true }));

  function ask() {
    setEmail("");
    setWrong(false);
    setAsking(true);
    focus(field);
  }

  function stop() {
    setAsking(false);
    focus(change);
  }

  function send(event: FormEvent) {
    event.preventDefault();
    const address = email.trim();
    if (!EMAIL.test(address)) {
      setWrong(true);
      field.current?.focus();
      return;
    }
    setSentTo(address);
    stop();
  }

  return (
    <div className="flex items-start gap-3.5">
      {host && !sentTo && <AccountPicture who={host} className="size-12" />}
      <div className="min-w-0 flex-1">
        <PartTitle>{title}</PartTitle>
        <PartHelp live>{help}</PartHelp>
        {!asking && (
          <div className="flex flex-wrap gap-x-[18px]">
            {hadHost && (
              <TextLink href={routes.hostDoor}>
                {sentTo ? "See it as the host" : "Send their link"}
              </TextLink>
            )}
            <TextButton ref={change} onClick={ask}>
              {hadHost ? "Change host" : "Add a host"}
            </TextButton>
          </div>
        )}
        {asking && (
          <form noValidate onSubmit={send}>
            <label
              htmlFor="host-email"
              className="mt-[18px] block text-note leading-[1.3] font-semibold"
            >
              {hadHost ? "New host’s email" : "Host’s email"}
            </label>
            <Field
              ref={field}
              id="host-email"
              type="email"
              autoComplete="off"
              placeholder="name@example.com"
              aria-invalid={wrong}
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setWrong(false);
              }}
              className="mt-2"
            />
            {wrong && (
              <p role="alert" className="mt-2 text-note leading-[1.35] font-medium text-red">
                That doesn’t look like an email address.
              </p>
            )}
            <div className="mt-3.5 flex flex-wrap items-center gap-x-5 gap-y-1.5">
              <Button type="submit" variant="outlineSmall">
                Send their link
              </Button>
              <TextButton onClick={stop}>Cancel</TextButton>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
