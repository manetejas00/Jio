"use client";

import { useEffect, useRef, type ComponentPropsWithRef, type Ref, type RefObject } from "react";
import { ModalLink as NextLink } from "@/components/modals/ModalLink";
import { useRouter } from "next/navigation";
import { exitRoute } from "@/animations/RouteMotion";

function useMagneticRegistration(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const element = ref.current;
    if (!element?.matches("button, a.button")) return;
    // Register only after this specific control has hydrated. Streamed Suspense
    // content can appear in the DOM before its React event handlers are ready.
    element.dataset.magneticMounted = "true";
    return () => { delete element.dataset.magneticMounted; };
  }, [ref]);
}

function assignRef<T>(ref: Ref<T> | undefined, node: T | null) {
  if (typeof ref === "function") ref(node);
  else if (ref) ref.current = node;
}

type MagneticOptions = { magneticStrength?: number; magnetic?: boolean };
function MagneticZone({ enabled, strength, children }: { enabled: boolean; strength: number; children: React.ReactNode }) {
  return enabled ? <span className="magnetic-zone" data-magnetic-zone="" data-magnetic-strength={strength}>{children}</span> : children;
}

/** Only full-size CTA controls move. Native events, form semantics and refs survive. */
export function MagneticButton({ ref, magneticStrength = 0.25, magnetic = true, ...props }: ComponentPropsWithRef<"button"> & MagneticOptions) {
  const element = useRef<HTMLButtonElement>(null);
  useMagneticRegistration(element);
  const enabled = magnetic && !!props.className?.split(/\s+/).includes("button") && props.type === "button";
  return <MagneticZone enabled={enabled} strength={magneticStrength}><button {...props} ref={node => { element.current = node; assignRef(ref, node); }} /></MagneticZone>;
}

/** Only links carrying the shared .button class register for magnetic motion. */
export function MagneticLink({ ref, onNavigate, magneticStrength = 0.25, magnetic = true, ...props }: ComponentPropsWithRef<typeof NextLink> & MagneticOptions) {
  const element = useRef<HTMLAnchorElement>(null);
  const router = useRouter();
  useMagneticRegistration(element);
  const enabled = magnetic && !!props.className?.split(/\s+/).includes("button");
  return <MagneticZone enabled={enabled} strength={magneticStrength}><NextLink {...props} onNavigate={event => {
    if (onNavigate) { onNavigate(event); return; }
    if (typeof props.href !== "string" || props.href.startsWith("#")) return;
    const href = props.href;
    const target = new URL(href, window.location.href);
    if (target.pathname === location.pathname && target.search === location.search) return;
    event.preventDefault();
    exitRoute(() => { if (props.replace) router.replace(href, { scroll: props.scroll }); else router.push(href, { scroll: props.scroll }); });
  }} ref={node => { element.current = node; assignRef(ref, node); }} /></MagneticZone>;
}
