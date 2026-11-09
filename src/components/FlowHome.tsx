"use client";

import Link from "next/link";
import { ModalLink } from "@/components/modals/ModalLink";
import { services as studioServices } from "@/lib/studio";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useMotionPreference } from "@/animations/MotionPreference";
import { createFluidSimulation } from "@/lib/fluidSimulation";
import { HomeOverview, HomeServiceCatalogue, HomeConcepts, HomeMethodology } from "./MigratedHomeContent";
import { referenceCTA } from "@/lib/referenceContent";
import styles from "./FlowHome.module.css";

const services = [
  ["Social Media Strategy & Management", "Give your brand a consistent presence across the channels your customers use.", "Channel planning", "Content calendars", "Publishing", "Performance reviews"],
  ["Content Creation & Branding", "Build a recognisable voice and visual style across posts, reels and campaign materials.", "Creative concepts", "Copywriting", "Branded graphics", "Short-form video"],
  ["Meta Ads", "Reach relevant audiences on Facebook and Instagram with campaigns built around a clear objective.", "Campaign setup", "Audience planning", "Creative testing", "Reporting"],
  ["Influencer Marketing", "Find creators whose audience and style fit your brand, then manage the collaboration from brief to delivery.", "Creator shortlisting", "Campaign briefs", "Coordination", "Content review"],
  ["Performance Marketing", "Connect campaigns to measurable actions such as enquiries, sign-ups or purchases.", "Campaign planning", "Conversion tracking", "Optimisation", "Reporting"],
  ["SEO & Website Marketing", "Help people find your website and make it easier for visitors to take the next step.", "Search-intent research", "On-page improvements", "Landing-page recommendations", "Measurement"],
];
const steps = [
  ["Understand the brief", "We start with your audience, offer, budget and the action you want people to take."],
  ["Plan the campaign", "We choose the channels, creative direction and measures that fit the brief."],
  ["Create and launch", "We develop the campaign assets, review them with you and launch across the agreed channels."],
  ["Review and improve", "We look at what people saw, clicked or enquired about, then use those findings to plan the next round."],
];
function Words({text, supporting = false}: {text: string; supporting?: boolean}) {
  return <>{text.split(" ").map((word, i) => <span key={i} className={styles.word} style={{"--delay": `${(supporting ? 1150 : 480) + i * (supporting ? 22 : 85)}ms`, "--duration": supporting ? "600ms" : "720ms"} as CSSProperties}>{word}{"\u00a0"}</span>)}</>;
}
function Ink() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const {reduced} = useMotionPreference();
  useEffect(() => {
    const element = canvas.current;
    if (!element || reduced || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let simulation: ReturnType<typeof createFluidSimulation>;
    let visible = true;
    const sync = () => simulation?.setActive(visible && !document.hidden);
    const fallback = () => { element.style.opacity = "0"; };
    try {
      simulation = createFluidSimulation(element);
      element.style.opacity = "1";
    } catch { fallback(); return; }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    observer.observe(element);
    document.addEventListener("visibilitychange", sync);
    element.addEventListener("ink-unavailable", fallback);
    sync();
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", sync); element.removeEventListener("ink-unavailable", fallback); simulation.destroy(); element.style.opacity = "0"; };
  }, [reduced]);
  return <canvas ref={canvas} className={styles.canvas} aria-hidden="true" />;
}
export function FlowHome() {
  const [selected, setSelected] = useState(0);
  const service = services[selected];
  return <div className={styles.home}>
    <section className={`${styles.hero} hero`} aria-labelledby="hero-title">
      <div className={styles.staticInk} aria-hidden="true"/><Ink/><div className={styles.scrim} aria-hidden="true"/>
      <div className={styles.heroCopy}>
        <h1 id="hero-title" aria-label="Reach the right audience. Build your presence. Grow with confidence."><span aria-hidden="true"><Words text="Reach the right audience. Build your presence. Grow with confidence."/></span></h1>
        <p className={styles.support}><Words supporting text="JIO Marketing helps businesses improve their online visibility and connect with customers through SEO, social media, digital advertising, content creation, and website marketing."/></p>
        <div className={styles.actions}><Link className={styles.pill} href="/contact">Start a conversation <span aria-hidden="true">↗</span></Link><a className={styles.secondary} href="#services">Explore Our Services <span aria-hidden="true">↓</span></a></div>
      </div>
      <div className={styles.heroBottom}><span>CONTENT · CREATORS · PAID MEDIA</span><a href="#services">SCROLL TO EXPLORE <span aria-hidden="true">↓</span></a><span>JIO MARKETING</span></div>
    </section>
    <HomeOverview/>
    <section id="services" className={styles.services} aria-labelledby="services-title">
      <div className={styles.sectionTop}><span className={styles.label}>01 / OUR SERVICES</span><span>Built around your business goal.</span></div>
      <div className={styles.sectionIntro}><h2 id="services-title">How we can help<span className={styles.dot}>.</span></h2><p>Whether you need a social media plan, a creator collaboration or a paid campaign, we work from your business goal.</p></div>
      <div className={styles.serviceIndex}>
        <div className={styles.serviceList} role="tablist" aria-label="Our services" aria-orientation="vertical">{services.map(([title], i) => <button key={title} id={`service-tab-${i}`} role="tab" aria-selected={selected === i} aria-controls="service-panel" tabIndex={selected === i ? 0 : -1} onClick={() => setSelected(i)} onKeyDown={e => { let next = i; if(e.key === "ArrowDown") next = (i + 1) % services.length; else if(e.key === "ArrowUp") next = (i + services.length - 1) % services.length; else if(e.key === "Home") next = 0; else if(e.key === "End") next = services.length - 1; else return; e.preventDefault(); setSelected(next); document.getElementById(`service-tab-${next}`)?.focus(); }}><span>0{i + 1}</span>{title}<b aria-hidden="true">↗</b></button>)}</div>
        <div className={styles.servicePanel} id="service-panel" role="tabpanel" aria-labelledby={`service-tab-${selected}`} tabIndex={0}><span className={styles.serviceNumber}>0{selected + 1} / 06</span><div key={selected} className={styles.panelCopy}><h3>{service[0]}</h3><p>{service[1]}</p><span className={styles.label}>WHAT WE DELIVER</span><ul>{service.slice(2).map(item => <li key={item}>{item}</li>)}</ul></div><ModalLink href={`/services#service=${studioServices[selected].id}&catalogue=studio`} className={styles.secondary}>Explore service details <span aria-hidden="true">↗</span></ModalLink><ModalLink href={`/contact?service=${encodeURIComponent(studioServices[selected].title)}`} className={styles.secondary}>Discuss a Project <span aria-hidden="true">↗</span></ModalLink></div>
      </div>
      <div className={styles.accordion}>{services.map(([title, description, ...items], i) => <details key={title} open={selected === i} onToggle={e => { if(e.currentTarget.open) setSelected(i); }}><summary><span>0{i + 1}</span>{title}<b aria-hidden="true">+</b></summary><div><p>{description}</p><span className={styles.label}>WHAT WE DELIVER</span><ul>{items.map(item => <li key={item}>{item}</li>)}</ul><ModalLink className={styles.secondary} href={`/services#service=${studioServices[i].id}&catalogue=studio`}>Explore service details <span aria-hidden="true">↗</span></ModalLink></div></details>)}</div>
      <HomeServiceCatalogue/>
    </section>
    <HomeConcepts/>
    <section className={styles.process} id="process" aria-labelledby="process-title"><div className={styles.sectionTop}><span className={styles.label}>02 / THE PROCESS</span><Link href="/process">Our approach <span aria-hidden="true">↗</span></Link></div><h2 id="process-title">How we run<br/>a campaign<span className={styles.dot}>.</span></h2><div className={styles.steps}>{steps.map(([title, text], i) => <article key={title}><div><span>0{i + 1}</span><span aria-hidden="true">{i === 3 ? "↺" : "↗"}</span></div><h3>{title}</h3><p>{text}</p><ModalLink className={styles.secondary} href={`/process#process=0${i + 1}`}>Explore this stage <span aria-hidden="true">↗</span></ModalLink></article>)}</div><HomeMethodology/></section>
    <section className={styles.contact} id="contact" aria-labelledby="contact-title"><span className={styles.label}>03 / LET’S TALK</span><h2 id="contact-title">What are<br/>you planning?</h2><p>Tell us about your business, who you want to reach and what you’d like your next campaign to achieve.</p><ModalLink href="/contact" className={styles.pill}>Discuss a Project <span aria-hidden="true">↗</span></ModalLink><p>{referenceCTA.eyebrow}</p><h3>Let’s discuss your digital marketing goals.</h3><p>{referenceCTA.copy}</p><ModalLink href="/contact" className={styles.secondary}>Start a conversation <span aria-hidden="true">↗</span></ModalLink><small>Start with a downloadable project brief.<br/>Direct enquiry submission is not available yet.</small></section>
  </div>;
}
