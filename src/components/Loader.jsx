import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

// Set before first paint so the page can't be scrolled behind the overlay.
// Doing it here rather than in index.html means it only ever applies when
// the JS that clears it has actually run.
document.documentElement.classList.add('is-loading');

// Don't flash the loader away on a warm cache — below this it reads as a
// glitch rather than a load.
const MIN_VISIBLE_MS = 700;

// Full-screen preloader: the logo sits under a sweeping scan beam (the same
// visual language as the receipt scanner in How It Works) above a bar that
// tracks real asset progress — every image on the page plus the web fonts —
// rather than a fixed fake timer.
export default function Loader() {
  const rootRef = useRef(null);
  const fillRef = useRef(null);
  const pctRef = useRef(null);
  const [done, setDone] = useState(false);

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const shownAt = performance.now();
      const progress = { value: 0 };

      const render = () => {
        if (fillRef.current) fillRef.current.style.transform = `scaleX(${progress.value})`;
        if (pctRef.current) pctRef.current.textContent = `${Math.round(progress.value * 100)}%`;
      };
      render();

      if (!reduced) {
        gsap.fromTo(
          '[data-loader-scan]',
          { yPercent: -150 },
          { yPercent: 150, duration: 1.2, ease: 'power1.inOut', repeat: -1 }
        );
        gsap.to('[data-loader-mark]', {
          scale: 1.05,
          duration: 1.4,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        });
      }

      // Plain DOM only — no tweens — so this can also serve as the escape
      // hatch when the animation clock itself is the thing that's stuck.
      let cleared = false;
      const clear = () => {
        if (cleared) return;
        cleared = true;
        document.documentElement.classList.remove('is-loading');
        // Flag as well as event: App may attach its listener after this
        // fires, so it needs a way to ask whether it already has.
        document.documentElement.dataset.loaded = 'true';
        window.dispatchEvent(new Event('pantry:loaded'));
        setDone(true);
      };

      const finish = () => {
        const wait = Math.max(0, MIN_VISIBLE_MS - (performance.now() - shownAt));
        gsap.delayedCall(wait / 1000, () => {
          if (reduced) {
            gsap.to(rootRef.current, { opacity: 0, duration: 0.3, onComplete: clear });
            return;
          }

          gsap
            .timeline({ onComplete: clear })
            .to('[data-loader-inner]', { y: -24, opacity: 0, duration: 0.4, ease: 'power2.in' })
            .to(rootRef.current, { yPercent: -100, duration: 0.75, ease: 'power3.inOut' }, 0.15);
        });
      };

      // Images already in the DOM at mount, plus one slot for the fonts.
      const images = Array.from(document.images);
      const total = images.length + 1;
      let loaded = 0;

      const bump = () => {
        loaded += 1;
        gsap.to(progress, {
          value: Math.min(loaded / total, 1),
          duration: 0.45,
          ease: 'power2.out',
          onUpdate: render,
          onComplete: () => {
            if (loaded >= total) finish();
          },
        });
      };

      images.forEach((img) => {
        if (img.complete) {
          bump();
        } else {
          img.addEventListener('load', bump, { once: true });
          img.addEventListener('error', bump, { once: true });
        }
      });

      const fonts = document.fonts ? document.fonts.ready : Promise.resolve();
      fonts.then(bump);

      // Never strand a visitor behind the overlay because one asset hung —
      // or because the animation clock stalled and the outro never ran.
      // setTimeout deliberately, not gsap.delayedCall: a GSAP timer would be
      // stopped by exactly the condition this is here to recover from.
      const bail = setTimeout(clear, 8000);

      return () => clearTimeout(bail);
    },
    { scope: rootRef }
  );

  if (done) return null;

  return (
    <div className="loader" ref={rootRef} role="status" aria-live="polite" aria-label="Loading">
      <div className="loader__inner" data-loader-inner>
        <div className="loader__mark" data-loader-mark>
          <img src="/assets/logo.png" alt="" className="loader__logo" />
          <span className="loader__scan" data-loader-scan />
        </div>

        <div className="loader__bar">
          <span className="loader__fill" ref={fillRef} />
        </div>

        <span className="loader__pct" ref={pctRef}>
          0%
        </span>
      </div>
    </div>
  );
}
