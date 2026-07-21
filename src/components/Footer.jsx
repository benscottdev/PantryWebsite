import { ArrowUp } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <img src="/assets/logo.png" alt="" className="footer__logo" />
          <span className="footer__brand-name">Pantry</span>
          <span className="footer__made-in">· Made in Australia</span>
        </div>
        <div className="footer__links">
          <a href="#" className="footer__link">
            Privacy
          </a>
          <a href="#" className="footer__link">
            Contact
          </a>
          <span className="footer__source">WASTE STATS: END FOOD WASTE AUSTRALIA</span>
        </div>

        {/* Mobile-only stand-in for the desktop floating back-to-top tab. */}
        <button
          type="button"
          className="footer__top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <ArrowUp size={14} strokeWidth={2.5} />
          Back to top
        </button>
      </div>
    </footer>
  );
}
