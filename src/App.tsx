import { brand, roasts } from './content';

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
                <a className="btn btn--primary" href="#build">Build your subscription</a>
                <a className="btn" href="#plans">Compare plans</a>
              </div>
            </div>
            <Reserved step={4} height={520}>Hairline figure that follows the cursor</Reserved>
          </div>
        </section>

        <section className="section" id="roasts">
          <div className="container">
            <h2>Three roasts, all year</h2>
            <ul className="roasts">
              {roasts.map((r) => (
                <li key={r.name}>
                  <p className="roasts__name">{r.name}</p>
                  <h3>{r.level}</h3>
                  <p>{r.taste}</p>
                  <p className="roasts__brew">{r.brew}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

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

        <section className="band fibre" id="plans">
          <div className="container">
            <div className="head">
              <h2>Pick a pace</h2>
              <p className="lead">Every plan can be paused, changed or cancelled.</p>
            </div>
            <Reserved step={2} height={380}>Astryx pricing table, three plans</Reserved>
          </div>
        </section>

        <section className="section" id="build">
          <div className="container split split--form">
            <div className="split__text">
              <h2>Build your subscription</h2>
              <p className="lead">Four choices, and your first bag is on its way.</p>
            </div>
            <Reserved step={2} height={460}>Astryx form: roast, grind, frequency, email</Reserved>
          </div>
        </section>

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
