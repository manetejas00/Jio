import { MarketingAnswers } from "@/components/MarketingAnswers";
import { serviceAnswers } from "@/lib/answers";
import { StructuredData } from "@/components/StructuredData";
import { pageMetadata } from "@/lib/site";
import { PageMotion } from "@/animations/PageMotion";
import { MotionHeading } from "@/animations/MotionHeading";
import { referenceFAQs } from "@/lib/referenceContent";
import { ServiceCards, CTA } from "@/components/Studio";
import { LateralPinServices } from "./LateralPinServices";

export const metadata = pageMetadata("/services");

export default function Services() {
  return (
    <PageMotion><StructuredData path="/services"/>
      <section className="container page-intro">
        <p className="eyebrow">Digital marketing capabilities</p>
        <MotionHeading as="h1">
          Clear strategy.<br />
          Targeted reach.<br />
          <span className="display-serif accent">Measurable growth.</span>
        </MotionHeading>
        <p className="lead">From improving search rankings and launching targeted advertising to creating engaging social media content and optimizing your website, JIO Marketing delivers dependable digital marketing services built around your business goals.</p>
        <div className="section-sm"><MotionHeading as="h2">
          Clear plans.<br />
          Relevant channels.<br />
          <span className="display-serif accent">Practical support.</span>
        </MotionHeading><p className="eyebrow">JIO Marketing services</p><p className="lead">
          Choose support that fits your business, from social media and branding to paid campaigns, creator partnerships, and search. JIO Marketing connects planning, delivery, and review around your priorities.
        </p></div>
      </section>

      <LateralPinServices />
      <section className="section container"><div className="section-heading"><MotionHeading as="h2">Additional marketing support</MotionHeading></div><ServiceCards/></section>

      <section className="section container split">
        <div>
          <p className="eyebrow">Tailored to your needs</p>
          <MotionHeading as="h2">
            Flexible services.<br />
            <span className="display-serif">A unified direction.</span>
          </MotionHeading>
          <p className="lead" style={{ marginTop: 24 }}>
            You may need support with one channel or a plan that brings several services together. We discuss your priorities, resources, and budget before agreeing on the scope. Outcomes depend on factors such as your offer, audience, competition, and budget; specific results are not guaranteed.
          </p><p>Every business has unique growth challenges. Whether you need a comprehensive digital marketing strategy or support in a specific channel, we tailor our solutions to your goals.</p>
        </div>
        <div>
          <details className="faq">
            <summary>Can we begin with a single service such as SEO or social media?</summary>
            <p>
              Yes. We can discuss a focused scope, such as social media management, Meta Ads, or SEO, and consider how it fits your wider marketing plan.
            </p><p>{referenceFAQs.services[0][1]}</p>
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
              We agree on objectives, audiences, campaign activity, measurement, and budget before launch. We review available campaign data and explain proposed adjustments. Advertising spend, service scope, and fees need to be agreed for your project.
            </p>
          </details>
          <details className="faq">
            <summary>How does the digital marketing process work?</summary>
            <p>
              We start with discovery, agree on a plan, create and launch the work, then review and refine it. You can explore each stage on our process page.
            </p><p>{referenceFAQs.services[3][1]}</p>
          </details>
          {referenceFAQs.services.filter((_,index)=>index===1||index===2).map(([question,answer])=><details className="faq" key={question}><summary>{question}</summary><p>{answer}</p></details>)}
        </div>
      </section>
      <MarketingAnswers items={serviceAnswers}/>
      <CTA />
    </PageMotion>
  );
}
