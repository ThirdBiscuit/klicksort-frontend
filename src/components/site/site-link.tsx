import Link from "next/link";
import type { ComponentProps } from "react";

type Props = ComponentProps<"a"> & { href: string };

// A link to another page, or to a part of this one. That last kind is not a Next Link:
// it doesn't scroll when the # is already in the address
export function SiteLink({ href, ...props }: Props) {
  return href.startsWith("#") ? <a href={href} {...props} /> : <Link href={href} {...props} />;
}
