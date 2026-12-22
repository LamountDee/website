import { useRef, useState, type KeyboardEvent } from 'react';
import { Icon } from '@astryxdesign/core/Icon';
import { faqs } from '../content';

/* Adapted from "FAQ Accordion Section" by kedhareswer on 21st.dev:
   https://21st.dev/@kedhareswer/components/slit-type-faq
   Kept: the open row changes surface, plus turns to a cross, arrow keys move
   between questions. */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function onKey(e: KeyboardEvent, i: number) {
    const last = faqs.length - 1;
    const to = { ArrowDown: i === last ? 0 : i + 1, ArrowUp: i === 0 ? last : i - 1, Home: 0, End: last }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    buttons.current[to]?.focus();
  }

  return (
    <section className="section section--flush" id="questions">
      <div className="container">
        <h2>Before you order</h2>
        <ul className="faq">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.question} className="faq__item" data-open={isOpen}>
                <h3>
                  <button
                    ref={(el) => { buttons.current[i] = el; }}
                    type="button"
                    id={`faq-q${i}`}
                    className="faq__question"
                    aria-expanded={isOpen}
                    aria-controls={`faq-a${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    onKeyDown={(e) => onKey(e, i)}
                  >
                    {f.question}
                    <Icon icon="close" size="sm" className="faq__icon" />
                  </button>
                </h3>
                <div className="faq__panel" id={`faq-a${i}`} role="region" aria-labelledby={`faq-q${i}`}>
                  <div className="faq__clip">
                    <p className="faq__answer">{f.answer}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
