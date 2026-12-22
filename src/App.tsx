import { useState } from 'react';
import { Button } from '@astryxdesign/core/Button';
import { brand } from './content';
import { Plans } from './sections/Plans';
import { Roasts } from './sections/Roasts';
import { Subscribe, type Order } from './sections/Subscribe';

/* Marks where a later build step lands, at roughly the size it will take. */
function Reserved({ step, children, height }: { step: number; children: string; height: number }) {
  return (
    <div className="reserved" style={{ minHeight: height }}>
      <p>{children}</p>
      <p>Step {step}</p>
    </div>
  );
}

export function App() {
  const [order, setOrder] = useState<Order>({ plan: 'two', roast: 'Morning' });
  const update = (next: Partial<Order>) => setOrder((o) => ({ ...o, ...next }));

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="nav">
        <div className="container nav__row">
          <a className="wordmark" href="#top">{brand}</a>
          <nav aria-label="Main">
            <a href="#plans">Plans</a>
            <a href="#build">Subscribe</a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="container hero__grid">
            <div className="hero__text">
              <h1>Fresh coffee before the last bag ends</h1>
              <p className="lead">Choose your roast and how often it arrives. Skip any time.</p>
              <div className="actions">
                <Button variant="primary" size="lg" label="Build your subscription" href="#build" />
                <Button size="lg" label="Compare plans" href="#plans" />
              </div>
            </div>
            <Reserved step={4} height={520}>Hairline figure that follows the cursor</Reserved>
          </div>
        </section>

        <Roasts onChoose={(roast) => update({ roast })} />

        <section className="section section--flush">
          <div className="container split">
            <div className="split__text">
              <h2>Roasted, cooled, posted</h2>
              <p className="lead">Each batch is roasted to order, so your bag never waits on a shelf.</p>
            </div>
            <figure className="split__photo" data-slot="roasting">
              <img
                src="/cooling-tray-960.jpg"
                width="960"
                height="674"
                loading="lazy"
                alt="Roasted coffee beans swept round a steel cooling tray by its paddle arm"
              />
            </figure>
          </div>
        </section>

        <Plans onChoose={(plan) => update({ plan })} />
        <Subscribe order={order} onOrder={update} />

        <section className="section section--flush" id="reviews">
          <div className="container">
            <h2>From the breakfast table</h2>
            <Reserved step={3} height={340}>Testimonials, adapted from 21st</Reserved>
          </div>
        </section>

        <section className="section section--flush" id="questions">
          <div className="container split split--faq">
            <h2>Before you order</h2>
            <Reserved step={3} height={400}>FAQ accordion, adapted from 21st</Reserved>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p className="footer__mast">{brand}</p>
          <nav aria-label="Footer">
            <a href="#roasts">Roasts</a>
            <a href="#plans">Plans</a>
            <a href="#build">Subscribe</a>
            <a href="#questions">Questions</a>
          </nav>
          <p className="footer__credit">
            Photograph: <a href="https://commons.wikimedia.org/wiki/File:Cooling_time_for_coffee.jpg">Jameswasswa</a>,{' '}
            <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>, warmed in tone
          </p>
        </div>
      </footer>
    </>
  );
}
