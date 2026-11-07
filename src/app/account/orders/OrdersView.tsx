"use client";
import { MagneticButton } from "@/components/MagneticControl";
import { useRef, useState } from "react";
import { useFlipFilter } from "@/animations/useFlipFilter";
import styles from "./page.module.css";

const groups = [
  { id: "active", label: "Active campaigns" },
  { id: "completed", label: "Completed" },
  { id: "planned", label: "Scheduled" },
];

const orders = [
  {
    reference: "JIO-MKT-104",
    group: "active",
    status: "In progress",
    place: "Search & Content Channels",
    estimated: "Review cycle: Q2 2026",
    address: "SEO & Content Marketing Scope",
    items: [
      { name: "Search Engine Optimization (SEO)", price: "Active", detail: "Technical & on-page audit" },
      { name: "Content Strategy & Copywriting", price: "Active", detail: "Monthly editorial calendar" },
    ],
    total: "Active Retainer",
  },
  {
    reference: "JIO-MKT-108",
    group: "active",
    status: "In progress",
    place: "Paid Advertising Channels",
    estimated: "Campaign flight: Q2 2026",
    address: "Targeted Digital Advertising",
    items: [
      { name: "Search Engine Ad Campaigns", price: "Active", detail: "Keyword targeting & bid management" },
      { name: "Paid Social Media Advertising", price: "Active", detail: "Audience segmentation & creative testing" },
    ],
    total: "Active Flight",
  },
  {
    reference: "JIO-MKT-092",
    group: "completed",
    status: "Completed",
    place: "Web & Brand Presence",
    estimated: "Completed: April 2026",
    address: "Website Marketing Optimization",
    items: [{ name: "Website Conversion Optimization", price: "Delivered", detail: "Landing page conversion pathway audit" }],
    total: "Delivered",
  },
  {
    reference: "JIO-MKT-115",
    group: "planned",
    status: "Scheduled",
    place: "Social Media Channels",
    estimated: "Scheduled: June 2026",
    address: "Social Media Community Strategy",
    items: [{ name: "Social Media Channel Strategy", price: "Scheduled", detail: "Multi-platform roadmap & scheduling" }],
    total: "Scheduled",
  },
];

export function OrdersView() {
  const [group, setGroup] = useState("active");
  const [expanded, setExpanded] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const visible = orders.filter((order) => order.group === group);

  const { recordBeforeFilter } = useFlipFilter(listRef, "[data-flip-id]", group, {
    duration: 0.55,
    ease: "power1.inOut",
    stagger: 0.04,
    scale: true,
    absolute: true,
  });

  const selectGroup = (id: string) => {
    if (id === group) return;
    recordBeforeFilter();
    setGroup(id);
  };

  return (
    <div><p className="note" style={{marginBottom:24}}>Demonstration campaign engagements for JIO Marketing. These are sample service scopes illustrating client portal tracking.</p><div className={styles.body}>
      <div className={styles.statuses} role="group" aria-label="Campaign status">
        {groups.map((item) => {
          const count = orders.filter((order) => order.group === item.id).length;
          const current = item.id === group;

          return (
            <MagneticButton
              key={item.id}
              className={current ? `${styles.status} ${styles.statusCurrent}` : styles.status}
              type="button"
              aria-pressed={current}
              onClick={() => selectGroup(item.id)}
            >
              {current ? <span className={styles.knob} aria-hidden="true" /> : null}
              <span className={styles.statusLabel}>{item.label}</span>
              <span className={styles.count}>{count}</span>
            </MagneticButton>
          );
        })}
      </div>

      <div ref={listRef} className={styles.list}>
        {visible.length === 0 ? <p className={styles.empty}>No engagements in this category.</p> : null}
        {visible.map((order) => (
          <article className={styles.card} key={order.reference} data-flip-id={order.reference}>
            <div className={styles.head}>
              <div>
                <p className={styles.reference}>{order.reference}</p>
                <p className={styles.place}>{order.place}</p>
              </div>
              <span className={styles.dots} aria-hidden="true" />
              <div className={styles.arrival}>
                <p>{order.estimated}</p>
                <p className={styles[order.group]}>{order.status}</p>
              </div>
              <p className={styles.address}>
                <PinIcon />
                <span>{order.address}</span>
              </p>
            </div>

            <ul className={styles.items}>
              {order.items.map((item) => (
                <li className={styles.item} key={`${order.reference}-${item.name}`}>
                  <span className={styles.photo} aria-hidden="true">■</span>
                  <span>
                    <span className={styles.itemName}>{item.name}</span>
                    <span className={styles.price}>{item.price}</span>
                  </span>
                  <span className={styles.detail}>{item.detail}</span>
                </li>
              ))}
            </ul>

            <div className={styles.foot}>
              <p className={styles.total}>
                Status: <strong>{order.total}</strong>
                <span>
                  {order.items.length} {order.items.length === 1 ? "deliverable" : "deliverables"}
                </span>
              </p>
              <MagneticButton className={styles.details} type="button" aria-expanded={expanded === order.reference} aria-controls={`order-${order.reference}`} onClick={() => setExpanded(expanded === order.reference ? null : order.reference)}>
                {expanded === order.reference ? "Hide details" : "Details"}
              </MagneticButton>
            </div>
            {expanded === order.reference && <div className={styles.expanded} id={`order-${order.reference}`}><p>Engagement scope: {order.reference}</p><p>{order.items.map(item => `${item.name} (${item.detail})`).join(" · ")}</p><p>This preview demonstrates how JIO Marketing clients monitor active deliverables and marketing campaign milestones.</p></div>}
          </article>
        ))}
      </div>
    </div></div>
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
