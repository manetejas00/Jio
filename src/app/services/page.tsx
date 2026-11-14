import { PageMotion } from "@/animations/PageMotion";
import { MotionHeading } from "@/animations/MotionHeading";
import { referenceFAQs } from "@/lib/referenceContent";
import { ServiceCards, CTA } from "@/components/Studio";
import { LateralPinServices } from "./LateralPinServices";

export const metadata = {
  title: "Digital Marketing Services",
  description:
    "Explore JIO Marketing services: social media management, content and branding, Facebook and Instagram Meta Ads, creator collaborations, performance marketing, and SEO and website marketing.",
};

export default function Services() {
  return (
    <PageMotion>
      <section className="container page-intro">
        <p className="eyebrow">Digital marketing capabilities</p>
        <MotionHeading as="h1">
          Clear strategy.<br />
          Targeted reach.<br />
          <span className="display-serif accent">Measurable growth.</span>
        </MotionHeading>
        <p className="lead">From search visibility and targeted paid advertising to engaging content and website optimization, JIO Marketing delivers dependable digital marketing tailored to your business goals.</p>
      </section>

      <LateralPinServices />
      <section className="section container"><div className="section-heading"><MotionHeading as="h2">Additional marketing capabilities</MotionHeading></div><ServiceCards/></section>

      <section className="section container split">
        <div>
          <p className="eyebrow">Tailored to your needs</p>
          <MotionHeading as="h2">
            Flexible services.<br />
            <span className="display-serif">A unified direction.</span>
          </MotionHeading>
          <p className="lead" style={{ marginTop: 24 }}>
            We tailor our scope to your business priorities, whether you need full multi-channel execution or focused support in SEO, paid media, or content. Every engagement is grounded in clear objectives and measurable results.
          </p>
        </div>
        <div>
          <details className="faq">
            <summary>Can we begin with a single service such as SEO or social media?</summary>
            <p>
              Yes. Many businesses start with a focused service—such as search engine optimization or Meta Ads—and expand cross-channel initiatives as their audience and revenue grow.
            </p>
          </details>
          <details className="faq">
            <summary>What should I share about my business?</summary>
            <p>
              Sharing your current website or social profiles, target audience, primary marketing goals, and any specific channels you want to prioritise will help us recommend the right approach.
            </p>
          </details>
          <details className="faq">
            <summary>How do you plan Meta Ads and performance campaigns?</summary>
            <p>
              We establish clear conversion objectives, audience segments, creative testing roadmaps, and budget guardrails before launch, followed by weekly transparent performance reporting.
            </p>
          </details>
          <details className="faq">
            <summary>How does the digital marketing process work?</summary>
            <p>
              We follow a four-stage methodology: discovery and audit, strategic planning, campaign launch, and continuous data-driven refinement. You can explore each stage on our process page.
            </p>
          </details>
        </div>
      </section>
      <CTA />
    </PageMotion>
  );
}
