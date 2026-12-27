import Link from "next/link";
import { GoogleIcon } from "@/components/ui/google-icon";
import { routes } from "@/lib/routes";

// The button is only a picture of Google's. There is no real sign-in yet
export function GoogleStep({ onContinue }: { onContinue: () => void }) {
  return (
    <>
      <h1 className="text-[104px] leading-[0.96] font-bold tracking-[-0.022em] text-balance tab:text-h2 phone:leading-[0.98]">
        Come on in
      </h1>
      <p className="mt-5 mb-8 leading-[1.45] text-pretty text-soft">
        Signing up is free. You pay per event, from ₹199.
      </p>
      <button
        type="button"
        onClick={onContinue}
        className="flex min-h-16 w-full cursor-pointer items-center justify-center gap-3.5 rounded-full border-2 border-ink bg-bg text-body leading-none font-semibold outline-offset-3 transition-[background-color] duration-140 ring-focus hover:bg-panel"
      >
        <GoogleIcon />
        Continue with Google
      </button>
      <p className="mt-4 mb-[1em] text-note leading-[1.38] text-pretty text-soft">
        Been here before? It’s the same button. By going on you accept the{" "}
        <Link
          href={`${routes.home}#questions`}
          className="rounded-md text-ink underline underline-offset-4 outline-offset-4 ring-focus hover:decoration-2 hover:underline-offset-6"
        >
          terms and privacy rules
        </Link>
        .
      </p>
    </>
  );
}
