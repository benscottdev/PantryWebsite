import WaitlistForm from './WaitlistForm';

export default function WaitlistCta() {
  return (
    <section id="waitlist" className="waitlist-cta">
      <div className="waitlist-cta__inner">
        <h2 className="waitlist-cta__title">Get in before launch.</h2>
        <p className="waitlist-cta__desc">
          Launching in Australia, 2026. Waitlist members get early access and founding-member Pro pricing. That's
          the whole pitch — no countdown timers.
        </p>
        <WaitlistForm variant="cta" />
        <p className="waitlist-cta__foot-note">ONE EMAIL WHEN WE LAUNCH. MAYBE TWO.</p>
      </div>
      <div className="waitlist-cta__year">2026</div>
    </section>
  );
}
