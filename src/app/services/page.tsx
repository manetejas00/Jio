import { MotionHeading } from "@/animations/MotionHeading";
import { CTA } from "@/components/Studio";
import { LateralPinServices } from "./LateralPinServices";

export const metadata = {
  title: "Digital Marketing Services",
  description:
    "Comprehensive digital marketing services by JIO Marketing: SEO, social media marketing, digital advertising, content creation, website marketing, and branding.",
};

export default function Services() {
  return (
    <>
      <section className="container page-intro">
        <p className="eyebrow">Digital marketing capabilities</p>
        <MotionHeading as="h1">
          Clear strategy.<br />
          Targeted reach.<br />
          <span className="display-serif accent">Measurable growth.</span>
        </MotionHeading>
        <p className="lead">
          From improving search rankings and launching targeted advertising to creating engaging social media content and optimizing your website, JIO Marketing delivers dependable digital marketing services built around your business goals.
        </p>
      </section>

      <LateralPinServices />

      <section className="section container split">
        <div>
          <p className="eyebrow">Tailored to your needs</p>
          <MotionHeading as="h2">
            Flexible services.<br />
            <span className="display-serif">A unified direction.</span>
          </MotionHeading>
          <p className="lead" style={{ marginTop: 24 }}>
            Every business has unique growth challenges. Whether you need a comprehensive digital marketing strategy or support in a specific channel, we tailor our solutions to your goals.
          </p>
        </div>
        <div>
          <details className="faq">
            <summary>Can we begin with a single service such as SEO or social media?</summary>
            <p>
              Yes. Many businesses start with a focused service, such as search engine optimization or social media marketing, and expand their digital marketing efforts as their needs grow.
            </p>
          </details>
          <details className="faq">
            <summary>What should I include when requesting a digital marketing brief?</summary>
            <p>
              Sharing your current website or social profiles, target audience, primary marketing goals, and any specific channels you want to prioritize will help us recommend the right approach.
            </p>
          </details>
          <details className="faq">
            <summary>How do you approach digital advertising and campaign budgets?</summary>
            <p>
              We design targeted ad campaigns on search and social platforms with clear audience targeting, transparent tracking, and budget controls aligned with your parameters.
            </p>
          </details>
          <details className="faq">
            <summary>How does the digital marketing process work?</summary>
            <p>
              We follow a structured four-stage methodology: discovery and analysis, strategy development, execution across chosen channels, and ongoing monitoring and refinement. Visit our process page to learn more.
            </p>
          </details>
        </div>
      </section>
      <CTA />
    </>
  );
}
