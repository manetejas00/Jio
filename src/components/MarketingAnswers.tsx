import { ModalLink } from "./modals/ModalLink";
import { marketingAnswers, type MarketingAnswer } from "@/lib/answers";

export function MarketingAnswers({items = marketingAnswers}: {items?: MarketingAnswer[]}) {
  return <section className="section container" aria-labelledby="marketing-answers-title">
    <p className="eyebrow">Useful starting points</p><h2 id="marketing-answers-title">Digital marketing, explained.</h2>
    <div style={{marginTop: 32}}>{items.map(item => <details className="faq" key={item.question}>
      <summary>{item.question}</summary><p>{item.answer}</p><ModalLink className="text-link" href={item.href}>{item.label} <span aria-hidden="true">↗</span></ModalLink>
    </details>)}</div>
  </section>;
}
