import { useEffect, useState } from 'react';
import { ScrollSmoother } from 'gsap/ScrollSmoother';

// Desktop-only floating tab, rotated on its side. Hidden until the hero
// has fully scrolled out of view, then fades/rises into place; falls back
// out of view again if you scroll back up into the hero. On mobile this
// is hidden entirely in favour of the plain link in the footer.
export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const heroEl = document.querySelector('[data-hero]');
    if (!heroEl) return undefined;

    const observer = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting), {
      threshold: 0,
    });
    observer.observe(heroEl);

    return () => observer.disconnect();
  }, []);

  return (
    <button
      type="button"
      className={`back-to-top${visible ? ' back-to-top--visible' : ''}`}
      // Hand the scroll to ScrollSmoother when it's running, otherwise its
      // easing fights the browser's own smooth-scroll. Falls back to native
      // for reduced-motion visitors, who never get a smoother.
      onClick={() => {
        const smoother = ScrollSmoother.get();
        if (smoother) smoother.scrollTo(0, true);
        else window.scrollTo({ top: 0, behavior: 'smooth' });
      }}
      aria-label="Back to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
    >
      {/* <ArrowUp size={13} strokeWidth={2.5} /> */}
      BACK TO TOP
    </button>
  );
}
