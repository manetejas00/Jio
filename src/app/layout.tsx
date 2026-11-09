import type { Metadata, Viewport } from "next";
import { pageMetadata, site } from "@/lib/site";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import "./globals.css";
import {ApplicationShell} from "@/components/ApplicationShell";
const fraunces=localFont({src:"../assets/fonts/fraunces/Fraunces-Variable.woff2",variable:"--font-fraunces",display:"swap",preload:false});
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.name,
  ...pageMetadata("/"),
  verification: {
    ...(process.env.GOOGLE_SITE_VERIFICATION ? {google: process.env.GOOGLE_SITE_VERIFICATION} : {}),
    ...(process.env.BING_SITE_VERIFICATION ? {other: {"msvalidate.01": process.env.BING_SITE_VERIFICATION}} : {}),
  },
};
export const viewport: Viewport = {width: "device-width", initialScale: 1, themeColor: "#04050c"};
export default function RootLayout({children}:{children:ReactNode}) {return <html lang="en" className={fraunces.variable} style={{backgroundColor:"#04050c"}}><head><link rel="preload" href="/fonts/onest-400.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/></head><body><ApplicationShell>{children}</ApplicationShell></body></html>;}
