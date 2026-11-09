"use client";
import { MotionHeading } from "@/animations/MotionHeading";

import type { ReactNode } from "react";
import { MagneticLink as Link } from "@/components/MagneticControl";
import { usePathname } from "next/navigation";
import { ViewTransition } from "react";
import styles from "./account.module.css";

const tabs = [
  { label: "Profile", href: "/account", icon: "profile" },
  { label: "Saved Resources", href: "/account/wishlist", icon: "heart" },
  { label: "Campaigns", href: "/account/orders", icon: "bag" },
  { label: "Company Details", href: "/account/address", icon: "pin" },
  { label: "Security", href: "/account/password", icon: "key" },
  { label: "Home", href: "/", icon: "out" },
];

export function AccountFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <div className={styles.page}>
      <header className={styles.bar}>
        <div>
          <p className={styles.hello}>Client workspace</p>
          <MotionHeading as="h1" className={styles.name}>Client portal <span className="display-serif accent">preview.</span></MotionHeading>
        </div>
        <nav className={styles.tabs} aria-label="Client Portal">
          {tabs.map((tab) => {
            const current = tab.href ? isCurrent(tab.href, pathname) : false;
            const className = current ? `${styles.tab} ${styles.tabCurrent}` : styles.tab;
            const content = (
              <>
                <TabIcon name={tab.icon} />
                <span>{tab.label}</span>
              </>
            );

            return (
              <Link
                key={tab.label}
                className={className}
                href={tab.href}
                aria-current={current ? "page" : undefined}
                transitionTypes={["account"]}
              >
                {content}
              </Link>
            );
          })}
        </nav>
      </header>
      <p className="notice" style={{marginBottom:24}}>Demonstration only. Profiles, campaign examples, and company details are placeholders, not real client records.</p><p className="notice">Frontend preview. Client profiles, campaign milestones, and company details are demonstration mockups.</p>
      <ViewTransition name="account-panel" share="account" default="none">
        {children}
      </ViewTransition>
    </div>
  );
}

function isCurrent(href: string, pathname: string) {
  if (href === "/account") return pathname === "/account";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function TabIcon({ name }: { name: string }) {
  if (name === "profile") return <ProfileIcon />;
  if (name === "heart") return <HeartIcon />;
  if (name === "bag") return <BagIcon />;
  if (name === "pin") return <PinIcon />;
  if (name === "key") return <KeyIcon />;
  return <LogoutIcon />;
}

function ProfileIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="8" r="3" />
      <path d="M6.5 19c1.2-2.4 3.1-3.5 5.5-3.5S16.3 16.6 17.5 19" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 19s-6.2-3.8-6.2-8A3.4 3.4 0 0 1 12 8.2 3.4 3.4 0 0 1 18.2 11c0 4.2-6.2 8-6.2 8z" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 7h12l-1 11H7L6 7z" />
      <path d="M9 7a3 3 0 0 1 6 0" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z" />
      <circle cx="12" cy="11" r="2" />
    </svg>
  );
}

function KeyIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="8" cy="12" r="3" />
      <path d="M11 12h9M17 12v3M14 12v2" />
    </svg>
  );
}

function LogoutIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M10 7V5H6v14h4v-2" />
      <path d="M10 12h8M15 9l3 3-3 3" />
    </svg>
  );
}
