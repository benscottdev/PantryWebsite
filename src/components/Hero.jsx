import { Fragment } from 'react';
import { TriangleAlert, CircleCheck, Clock, ArrowRight } from 'lucide-react';
import WaitlistForm from './WaitlistForm';
import PhoneFrame from './PhoneFrame';

// Two stacked copies of the label sit in a clipped box; hovering slides
// the whole stack up by one line so the hidden duplicate rises into view,
// then it falls back down the instant the hover ends.
function NavLink({ href, children }) {
  return (
    <a href={href} className="nav__link" data-nav-item>
      <span className="nav__link-flip">
        <span className="nav__link-flip-line">{children}</span>
        <span className="nav__link-flip-line" aria-hidden="true">
          {children}
        </span>
      </span>
    </a>
  );
}

// The headline is set word by word rather than as one string: each word gets
// its own clipping box so the intro can slide the words up out of a mask,
// staggered, instead of fading a whole block in. Words still sit in normal
// inline flow, so the line breaks stay the browser's job at every width.
const HEADLINE = ['Stop', 'buying', 'food', "you'll", 'never', 'eat.'];
const ACCENT_WORD = 'never';

export default function Hero() {
  return (
    <header className="hero" data-hero>
      <div className="hero__glow" data-hero-glow aria-hidden="true" />
      <div className="hero__grain" aria-hidden="true" />

      <nav className="nav">
        <div className="nav__brand" data-nav-item>
          <img src="/assets/logo.png" alt="Pantry logo" className="nav__logo" />
          <span className="nav__brand-name">Pantry</span>
        </div>
        <div className="nav__links">
          <NavLink href="#how">HOW IT WORKS</NavLink>
          <NavLink href="#features">FEATURES</NavLink>
          {/* Its own hook rather than [data-nav-item]: the CTA gets a pop of
              its own instead of joining the nav's fade-down stagger. */}
          <a href="#waitlist" className="nav__cta" data-nav-cta>
            Join Waitlist
            <ArrowRight size={16} strokeWidth={2.5} />
          </a>
        </div>
      </nav>

      <div className="phone-wrap" data-phone-wrap>
        <PhoneFrame variant="hero" data-phone>
          <img src="/assets/app-home.png" alt="Pantry app home screen" />
        </PhoneFrame>
        {/* Each chip is two boxes: GSAP drives the outer one (intro pop +
            scroll parallax) while the inner one carries the CSS float. A
            running CSS animation outranks inline styles, so sharing one
            element would let `bob` swallow every transform GSAP writes. */}
        <div className="chip chip--warn" data-chip>
          <div className="chip__inner">
            <span className="chip__icon">
              <TriangleAlert size={13} strokeWidth={2.5} />
            </span>
            Baby spinach · 2 days left
          </div>
        </div>
        <div className="chip chip--ok" data-chip>
          <div className="chip__inner">
            <span className="chip__icon">
              <CircleCheck size={13} strokeWidth={2.5} />
            </span>
            Cheddar · 60 days left
          </div>
        </div>
        <div className="chip chip--soon" data-chip>
          <div className="chip__inner">
            <span className="chip__icon">
              <Clock size={13} strokeWidth={2.5} />
            </span>
            Chicken · Tomorrow
          </div>
        </div>
      </div>

      <div className="hero__inner">
        <div className="hero__content" data-hero-content>
          <div className="hero__badge eyebrow" data-hero-badge>
            <span className="hero__dot" />
            AUSTRALIA · LAUNCHING 2026
          </div>
          <h1 className="hero__title">
            {HEADLINE.map((word) => (
              <Fragment key={word}>
                <span className="hero__word">
                  <span className="hero__word-inner" data-hw>
                    {word === ACCENT_WORD ? (
                      <span className="never">
                        {word}
                        <span className="never__rule" data-hrule aria-hidden="true" />
                      </span>
                    ) : (
                      word
                    )}
                  </span>
                </span>{' '}
              </Fragment>
            ))}
          </h1>
          <p className="hero__desc" data-hero-fade>
            Pantry keeps an eye on every grocery purchase, alerts you before items expire, and helps turn forgotten ingredients into dinner, not landfill.
          </p>
          <div data-hero-fade>
            <WaitlistForm variant="hero" />
          </div>
          <p className="hero__foot-note" data-hero-fade>
            FREE FOREVER · PRO FOR UNLIMITED
          </p>
        </div>
      </div>
    </header>
  );
}
