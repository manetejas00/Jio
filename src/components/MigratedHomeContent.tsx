import { ModalLink as Link } from "@/components/modals/ModalLink";
import { LogoFilm } from "./LogoFilm";
import { ServiceCards } from "./Studio";
import { StudioNumbers } from "@/animations/StudioNumbers";
import { HorizontalWork } from "@/animations/HorizontalWork";
import { referenceServices } from "@/lib/referenceContent";
import styles from "./FlowHome.module.css";

export function HomeOverview() {
  return <section className={styles.services} id="about" aria-labelledby="overview-title">
    <div className={styles.sectionTop}><span className={styles.label}>Strategy. Visibility. Growth.</span><span>Dependable digital marketing services</span></div>
    <div className={styles.sectionIntro}><h2 id="overview-title">Creative campaigns for the people you want to reach.</h2><p>JIO Marketing brings content, creator partnerships and paid media together to help your business reach the right audience and generate enquiries.</p></div>
    <div className={styles.sectionTop}><span>Dependable strategies. Focused online execution.</span><span>THE JIO MARKETING WAY</span></div>
    <div className={styles.sectionIntro}><div><span className={styles.label}>STRATEGY → GROWTH</span><h3>Ideas that move your business forward.</h3></div><div><span className={styles.label}>A DEPENDABLE APPROACH</span><p>Clear marketing strategy.<br/>Every channel, working together.</p><LogoFilm label="About JIO Marketing"/><Link href="/style" className={styles.secondary}>Experience Website <span aria-hidden="true">↗</span></Link></div></div>
    <div className={styles.sectionTop}><span>DEPENDABLE DIGITAL MARKETING.</span><span>Search Engine Optimization (SEO) · Social Media Marketing · Digital Advertising · Content Creation · Website Marketing</span></div>
    <div className={styles.sectionIntro}><div><span className={styles.label}>About JIO Marketing</span><h2>Helping businesses<br/>connect and grow online.</h2></div><div><p>In an increasingly competitive digital landscape, having an effective online presence is vital. JIO Marketing partners with businesses to provide dependable digital marketing services that increase visibility, attract qualified visitors, and turn interest into lasting customer relationships.</p><Link href="/about" className={styles.secondary}>Learn more about JIO Marketing <span aria-hidden="true">↗</span></Link></div></div>
    <div className={styles.steps}>{["01 / Visibility", "02 / Engagement", "03 / Growth"].map((title) => <article key={title}><h3>{title}</h3></article>)}</div>
    <p>Visibility. Engagement. Growth.</p><p>The foundation of our digital marketing approach.</p>
    <StudioNumbers/>
  </section>;
}
export function HomeServiceCatalogue() {
  return <div><div className={styles.sectionIntro}><div><span className={styles.label}>Comprehensive digital services</span><h2>Tailored solutions for<br/>your business goals.</h2></div><Link className={styles.secondary} href="/services">View all services <span aria-hidden="true">↗</span></Link></div><ServiceCards items={referenceServices} catalogue="reference"/></div>;
}
export function HomeConcepts() {
  return <section className={styles.services} id="work" aria-labelledby="concepts-title"><div className={styles.sectionTop}><span className={styles.label}>Our work &amp; concepts</span><span>Illustrative marketing concepts</span></div><div className={styles.sectionIntro}><h2 id="concepts-title">Marketing strategies in practice.</h2><p>Concept studies and marketing frameworks showcasing how SEO, targeted ads, content, and website optimization drive digital success.</p></div><p>These are illustrative concepts, not commissioned client projects or evidence of campaign results.</p><HorizontalWork/><div className={styles.sectionTop}><span>Clear strategy. Purposeful content. Measurable impact.</span><Link href="/work" className={styles.secondary}>View all concepts <span aria-hidden="true">↗</span></Link></div></section>;
}
export function HomeMethodology() {
  return <div><div className={styles.sectionIntro}><div><span className={styles.label}>How we work together</span><h2>A clear path to<br/>online growth.</h2></div><Link href="/process" className={styles.secondary}>Explore our process <span aria-hidden="true">↗</span></Link></div><div className={styles.steps}>{[
    ["01", "Discover & analyze", "We examine your business goals, target audience, and current digital presence to identify key opportunities."],
    ["02", "Develop the strategy", "We create a targeted digital marketing roadmap across SEO, content, advertising, and website touchpoints."],
    ["03", "Execute & optimize", "We launch focused campaigns, analyze ongoing performance data, and continuously refine for sustainable growth."],
  ].map(([n,title,copy]) => <article key={n}><div><span>{n}</span></div><h3>{title}</h3><p>{copy}</p></article>)}</div></div>;
}
