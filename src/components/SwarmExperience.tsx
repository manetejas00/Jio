"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";

function pageWindow() {
  return window as Window & {
    SwarmCursorsConfig?: {
      trigger?: string;
      label?: string;
      position?: string;
      hotkey?: string;
      delay?: number;
      paths?: string;
      reducedMotion?: string;
    };
    SwarmCursors?: {
      start?: () => void;
      showTrigger?: () => void;
      hideTrigger?: () => void;
      isRunning?: () => boolean;
      stop?: (reveal?: boolean) => void;
    };
  };
}

if (typeof window !== "undefined") {
  pageWindow().SwarmCursorsConfig = {
    trigger: "button",
    label: "Experience Website",
    position: "bottom-right",
    hotkey: "alt+shift+s",
    paths: "", // empty list matches all pages on the site
    delay: 600,
    reducedMotion: "skip",
  };
}

export function SwarmExperience() {
  const pathname = usePathname();

  useEffect(() => {
    // Show trigger whenever mounted or on route navigation
    const checkAndShow = () => {
      const swarm = pageWindow().SwarmCursors;
      if (pathname === "/") {
        swarm?.stop?.(false);
        swarm?.hideTrigger?.();
      } else {
        swarm?.showTrigger?.();
      }
    };

    checkAndShow();
    const timer = setInterval(checkAndShow, 100);
    const cancel = setTimeout(() => clearInterval(timer), 2000);

    return () => {
      clearInterval(timer);
      clearTimeout(cancel);
    };
  }, [pathname]);

  return pathname === "/" ? null : <Script src="/swarm-cursors.js" strategy="afterInteractive" />;
}
