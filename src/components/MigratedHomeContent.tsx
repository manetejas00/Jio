import Link from "next/link";
import { LogoFilm } from "./LogoFilm";
import { ServiceCards } from "./Studio";
import { StudioNumbers } from "@/animations/StudioNumbers";
import { HorizontalWork } from "@/animations/HorizontalWork";
import { referenceServices } from "@/lib/referenceContent";
import styles from "./FlowHome.module.css";

export function HomeOverview() {
  return <section className={styles.services} id="about" aria-labelledby="overview-title">
    <div className={styles.sectionTop}><span className={styles.label}>01 / ABOUT JIO MARKETING</span><span>Dependable digital marketing services</span></div>
    <div className={styles.sectionIntro}>
      <div><span className={styles.label}>STRATEGY → VISIBILITY → GROWTH</span><h2 id="overview-title">Helping businesses<br/>connect and grow online.</h2></div>
      <div><p>We partner with ambitious brands to increase search visibility, engage qualified audiences, and turn online interest into lasting customer relationships.</p><LogoFilm label="About JIO Marketing"/><Link href="/about" className={styles.secondary}>Learn more about JIO Marketing <span aria-hidden="true">↗</span></Link></div>
    </div>
    <div className={styles.steps}>{[
      ["01 / Visibility", "Targeted search presence and high-intent audience discovery across Google and social channels."],
      ["02 / Engagement", "Cohesive brand storytelling, creative content, and community interactions that build trust."],
      ["03 / Growth", "Data-driven performance campaigns and website conversion pathways that turn clicks into revenue."]
    ].map(([title, desc]) => <article key={title}><h3>{title}</h3><p>{desc}</p></article>)}</div>
    <StudioNumbers/>
  </section>;
}
export function HomeServiceCatalogue() {
  return null;
}
export function HomeConcepts() {
  return <section className={styles.services} id="work" aria-labelledby="concepts-title">
    <div className={styles.sectionTop}><span className={styles.label}>OUR WORK &amp; CONCEPTS</span><span>Illustrative marketing frameworks</span></div>
    <div className={styles.sectionIntro}><h2 id="concepts-title">Marketing strategies in practice.</h2><p>Concept studies showcasing how SEO, targeted ads, content, and website optimization drive digital success.</p></div>
    <HorizontalWork/>
    <div className={styles.sectionTop}><span>Clear strategy. Purposeful content. Measurable impact.</span><Link href="/work" className={styles.secondary}>View all concepts <span aria-hidden="true">↗</span></Link></div>
  </section>;
}
export function HomeMethodology() {
  return null;
}
