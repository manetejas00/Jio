"use client";
import type {ReactNode} from "react";
import {usePathname} from "next/navigation";
import {ModalProvider} from "@/components/modals/ModalProvider";
import {MotionPreferenceProvider} from "@/animations/MotionPreference";
import {RouteMotion} from "@/animations/RouteMotion";
import {SiteHeader} from "@/components/SiteHeader";
import {SiteFooter} from "@/components/SiteFooter";
import {Analytics} from "@/components/Analytics";
import {MagneticButtons} from "@/components/MagneticButtons";
export function ApplicationShell({children}:{children:ReactNode}) {
 const path=usePathname();
 if(path==="/admin" || path.startsWith("/admin/"))return <>{children}</>;
 return <MotionPreferenceProvider><ModalProvider><a className="skip-link" href="#main-content">Skip to content</a><SiteHeader/><main id="main-content" tabIndex={-1}><RouteMotion>{children}</RouteMotion></main><SiteFooter/><Analytics/><MagneticButtons/></ModalProvider></MotionPreferenceProvider>;
}
