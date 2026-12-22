import { useState } from 'react';
import { Button } from '@astryxdesign/core/Button';
import { testimonials } from '../content';

/* Adapted from "Editorial Testimonial" by jatin-yadav05 on 21st.dev:
   https://21st.dev/@jatin-yadav05/components/editorial-testimonial
   Kept: one large quote, line markers, previous and next. */
function Chevron({ back = false }: { back?: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d={back ? 'M12.5 4 6.5 10l6 6' : 'm7.5 4 6 6-6 6'} stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function Testimonials() {
  const [active, setActive] = useState(0);
  const count = testimonials.length;
  const step = (by: number) => setActive((i) => (i + by + count) % count);

  return (
    <section className="section section--flush" id="reviews">
      <div className="container">
        <h2>From the breakfast table</h2>
        <div className="quotes">
          {/* Every quote shares one grid cell, so the tallest sets the height
              and the page never jumps when the quote changes. */}
          <div className="quotes__stage" aria-live="polite">
            {testimonials.map((t, i) => (
              <figure key={t.quote} className="quote" aria-hidden={i !== active}>
                <blockquote>{t.quote}</blockquote>
                <figcaption>
                  <strong>{t.name}</strong>
                  <span>{t.detail}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="quotes__nav">
            <div className="quotes__marks">
              {testimonials.map((t, i) => (
                <button
                  key={t.quote}
                  type="button"
                  aria-label={`Show quote ${i + 1} of ${count}`}
                  aria-current={i === active ? 'true' : undefined}
                  onClick={() => setActive(i)}
                />
              ))}
            </div>
            <div className="quotes__steps">
              <Button size="lg" isIconOnly label="Previous quote" icon={<Chevron back />} onClick={() => step(-1)} />
              <Button size="lg" isIconOnly label="Next quote" icon={<Chevron />} onClick={() => step(1)} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
