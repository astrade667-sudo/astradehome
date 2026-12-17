"use client";

import Link from "next/link";
import type { ComponentProps } from "react";

type MetaEvent = "Contact" | "Lead";

declare global {
  interface Window {
    fbq?: (command: "track", eventName: MetaEvent) => void;
  }
}

type MetaEventLinkProps = ComponentProps<typeof Link> & {
  metaEvent: MetaEvent;
};

export default function MetaEventLink({
  metaEvent,
  onClick,
  ...props
}: MetaEventLinkProps) {
  return (
    <Link
      {...props}
      onClick={(event) => {
        window.fbq?.("track", metaEvent);
        onClick?.(event);
      }}
    />
  );
}