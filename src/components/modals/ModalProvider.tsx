"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { BaseModal } from "./BaseModal";
import { ModalContext } from "./ModalContext";
import { modalFromHref, modalTitle, type ModalRequest } from "./modalRegistry";

const ModalContent = dynamic(() => import("./ModalContent"), {loading: () => <p role="status">Loading details…</p>});

export function ModalProvider({children}: {children: ReactNode}) {
  const [request, setRequest] = useState<ModalRequest | null>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const deepLink = useRef(false);
  const pathname = usePathname();
  const open = useCallback((next: ModalRequest, opener?: HTMLElement) => {
    // Replacing details with a brief keeps one dialog and the original focus destination.
    if (!document.querySelector("dialog[open]")) trigger.current = opener || (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    setRequest(next);
  }, []);
  const close = useCallback(() => {
    setRequest(null);
    if (deepLink.current) {
      const url = new URL(window.location.href);
      url.hash = "";
      url.searchParams.delete("study");
      window.history.replaceState(window.history.state, "", url.pathname + url.search);
      deepLink.current = false;
    }
  }, []);
  const restoreFocus = useCallback(() => {
    const destination = trigger.current;
    if (destination?.isConnected && destination.getClientRects().length) destination.focus({preventScroll: true});
    else if (destination?.closest("#mobile-navigation")) document.querySelector<HTMLElement>('button[aria-controls="mobile-navigation"]')?.focus({preventScroll: true});
    else document.querySelector<HTMLElement>("#main-content")?.focus({preventScroll: true});
  }, []);

  useEffect(() => {
    function sync() {
      const url = new URL(window.location.href);
      // Contact and Privacy remain complete public pages on direct visits.
      const next = (url.hash || (url.pathname === "/work" && url.searchParams.has("study")))
        ? modalFromHref(url.pathname + url.search + url.hash) : null;
      deepLink.current = !!next;
      setRequest(next);
    }
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {window.removeEventListener("hashchange", sync); window.removeEventListener("popstate", sync);};
  }, [pathname]);

  return <ModalContext.Provider value={{open, close}}>{children}{request &&
    <BaseModal title={modalTitle(request)} onClose={close} restoreFocus={restoreFocus} dismissOutside={request.type !== "contact"}>
      <ModalContent key={JSON.stringify(request)} request={request}/>
    </BaseModal>}
  </ModalContext.Provider>;
}
