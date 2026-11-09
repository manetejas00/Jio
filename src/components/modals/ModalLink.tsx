"use client";

import NextLink from "next/link";
import { useContext, type ComponentPropsWithRef } from "react";
import { ModalContext } from "./ModalContext";
import { modalFromHref } from "./modalRegistry";

/** Real parent URLs remain usable in a new tab and without client JavaScript. */
export function ModalLink({onClick, ...props}: ComponentPropsWithRef<typeof NextLink>) {
  const modals = useContext(ModalContext);
  const request = typeof props.href === "string" ? modalFromHref(props.href) : null;
  return <NextLink {...props} aria-haspopup={request ? "dialog" : props["aria-haspopup"]}
    prefetch={request ? false : props.prefetch} onClick={event => {
      onClick?.(event);
      if (!request || !modals || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || props.target === "_blank" || props.download) return;
      if ((request.type === "contact" && window.location.pathname === "/contact") || (request.type === "privacy" && window.location.pathname === "/privacy")) return;
      event.preventDefault();
      modals.open(request, event.currentTarget);
    }}/>;
}
