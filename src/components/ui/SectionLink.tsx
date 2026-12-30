"use client";

import Link from "next/link";
import type { ComponentProps } from "react";

type Props = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

/**
 * Menu link that always lands at the top of its section. Next.js does not
 * scroll when the link points to the page already open, so that case is
 * handled here.
 */
export function SectionLink({ href, onClick, ...props }: Props) {
  return (
    <Link
      {...props}
      href={href}
      onClick={(e) => {
        onClick?.(e);
        const newTab = e.metaKey || e.ctrlKey || e.shiftKey || e.altKey;
        if (!e.defaultPrevented && !newTab && window.location.pathname === href) window.scrollTo({ top: 0 });
      }}
    />
  );
}
