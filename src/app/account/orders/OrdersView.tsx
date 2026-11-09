"use client";
import { referenceOrders } from "@/lib/referenceContent";
import { MagneticButton } from "@/components/MagneticControl";
import { useRef, useState } from "react";
import { useFlipFilter } from "@/animations/useFlipFilter";
import styles from "./page.module.css";

const groups = [
  { id: "active", label: "Active campaigns" },
  { id: "completed", label: "Completed" },
  { id: "planned", label: "Scheduled" },
];

const retainedOrders = [
  {
    reference: "PLACEHOLDER-01",
    group: "active",
    status: "In progress",
    place: "Search & Content Channels",
    estimated: "Review date: not set",
    address: "SEO & Content Marketing Scope",
    items: [
      { name: "SEO & Website Marketing", price: "Active", detail: "Technical & on-page audit" },
      { name: "Content Creation & Branding", price: "Active", detail: "Monthly editorial calendar" },
    ],
    total: "Active Retainer",
  },
  {
    reference: "PLACEHOLDER-02",
    group: "active",
    status: "In progress",
    place: "Paid Advertising Channels",
    estimated: "Campaign dates: not set",
    address: "Targeted Digital Advertising",
    items: [
      { name: "Performance Marketing", price: "Active", detail: "Keyword targeting & bid management" },
      { name: "Meta Ads for Facebook & Instagram", price: "Active", detail: "Audience segmentation & creative testing" },
    ],
    total: "Active Flight",
  },
  {
    reference: "PLACEHOLDER-03",
    group: "completed",
    status: "Completed",
    place: "Web & Brand Presence",
    estimated: "Completion date: not set",
    address: "Website Marketing Optimization",
    items: [{ name: "Website Conversion Optimization", price: "Delivered", detail: "Landing page conversion pathway audit" }],
    total: "Delivered",
  },
  {
    reference: "PLACEHOLDER-04",
    group: "planned",
    status: "Scheduled",
    place: "Social Media Channels",
    estimated: "Schedule: not set",
    address: "Social Media Community Strategy",
    items: [{ name: "Social Media Strategy & Management", price: "Scheduled", detail: "Multi-platform roadmap & scheduling" }],
    total: "Scheduled",
  },
];

const orders = retainedOrders.map((order,index)=>({...order,source:referenceOrders[index]}));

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
    <div><p className="note" style={{marginBottom:24}}>Placeholder campaign records only. These examples illustrate the portal layout and do not represent JIO Marketing clients, contracts, or delivered work.</p><p>Demonstration campaign engagements for JIO Marketing. These are sample service scopes illustrating client portal tracking.</p><div className={styles.body}>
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
                <p>{order.estimated}</p><p>{order.source.estimated}</p>
                <p className={styles[order.group]}>{order.status}</p>
              </div>
              <p className={styles.address}>
                <PinIcon />
                <span>{order.address}</span>
              </p>
            </div>

            <ul className={styles.items}>
              {order.items.map((item,index) => (
                <li className={styles.item} key={`${order.reference}-${item.name}`}>
                  <span className={styles.photo} aria-hidden="true">■</span>
                  <span>
                    <span className={styles.itemName}>{item.name}</span>
                    <span className={styles.price}>{item.price}</span><span className={styles.price}>{order.source.items[index]?.name}</span>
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
            {expanded === order.reference && <div className={styles.expanded} id={`order-${order.reference}`}><p>Engagement scope: {order.reference}</p><p>{order.items.map(item => `${item.name} (${item.detail})`).join(" · ")}</p><p>This placeholder shows how campaign information could be displayed. No live client activity is connected.</p></div>}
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
