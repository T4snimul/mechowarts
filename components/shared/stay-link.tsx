"use client";

import type { ComponentProps } from "react";
import Link from "next/link";

/** A link to another view of the open page, which has nothing to load for it. */
export default function StayLink({
  href,
  ...props
}: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  return (
    <Link
      {...props}
      href={href}
      prefetch={false}
      onNavigate={(event) => {
        event.preventDefault();
        window.history.pushState(null, "", href);
      }}
    />
  );
}
