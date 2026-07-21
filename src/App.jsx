import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { useGSAP } from '@gsap/react';
import Hero from './components/Hero';
import Ticker from './components/Ticker';
import Problem from './components/Problem';
import HowItWorks from './components/HowItWorks';
import Calculator from './components/Calculator';
import Notifications from './components/Notifications';
import Features from './components/Features';
import WaitlistCta from './components/WaitlistCta';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import Loader from './components/Loader';

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, useGSAP);

export default function App() {
  const rootRef = useRef(null);
  const wrapperRef = useRef(null);
  const contentRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Shared between the reduced-motion branch and the narrow-viewport
      // branch below — both skip the pinned scroll-scrub for "How it works"
      // and land the receipt phone straight on its finished, readable state
      // instead of the pin choreography's parked starting point.
      const setHowFinalState = () => {
        gsap.set('[data-scan-phone]', { opacity: 1, y: 0, rotationX: 0 });
        gsap.set('[data-capture]', { opacity: 0 });
        gsap.set('[data-receipt-head]', { opacity: 1, y: 0 });
        gsap.set('[data-receipt-row]', { opacity: 1, y: 0 });
        gsap.set('[data-receipt-cta]', { opacity: 1, y: 0 });
        gsap.set('[data-step1]', { opacity: 1, borderLeftColor: '#6DD44E' });
        gsap.set('[data-step2]', { opacity: 1, borderLeftColor: '#6DD44E' });
        gsap.set('[data-step3]', { opacity: 1, borderLeftColor: '#6DD44E' });
        gsap.set('[data-pchip]', { scale: 1, rotation: 0 });
        gsap.set('[data-meal]', { yPercent: 0, y: 0, rotation: -3 });
      };

      // Same idea for "Notifications": lands on the evening/Pro state rather
      // than parked off-screen waiting for a pin that isn't going to run.
      // Used for reduced-motion, where nothing should move at all — the
      // narrow-viewport branch below uses the auto-looping version instead
      // so a phone-width visitor still gets to see *both* notifications.
      const setNotifFinalState = () => {
        gsap.set('[data-notif-banner]', { y: -14, left: 22, right: 22, scale: 0.97, opacity: 0.82, zIndex: 2 });
        gsap.set('[data-notif-banner-pro]', { y: 0, opacity: 1, zIndex: 3 });
        gsap.set('[data-notif-line-inner]', { y: 0, yPercent: 100 });
        gsap.set('[data-notif-line="2"] [data-notif-line-inner]', { y: 0, yPercent: 0 });
        gsap.set('[data-notif-dot]', { backgroundColor: 'rgba(26,29,24,0.14)', width: 22 });
        gsap.set('[data-notif-dot="2"]', { backgroundColor: '#1f5c43', width: 30 });
        const reel = document.querySelector('[data-notif-reel]');
        if (reel) {
          const rows = reel.children.length;
          gsap.set(reel, { yPercent: (-100 / rows) * (rows - 1) });
        }
        const meridiemEl = document.querySelector('[data-notif-meridiem]');
        if (meridiemEl) meridiemEl.textContent = 'pm';
      };

      // Narrow-viewport replacement for the pinned notifications timeline:
      // same two-notification story (morning nudge, then the evening Pro
      // one), the same rotating copy and rolling clock, just wall-clock
      // timed and set to `repeat: -1` instead of tied to scroll. A static
      // final state only ever shows the second notification — on a phone
      // there's no pin to scrub through to the first one, so without this
      // the morning message and the first two lines of copy would be
      // permanently invisible. Gated to the section's visibility (play
      // while it's on screen, pause once it isn't) so it doesn't run —
      // or drain battery — forever off-screen.
      const buildMobileNotifLoop = () => {
        const notifLines = gsap.utils.toArray('[data-notif-line-inner]');
        const notifDots = gsap.utils.toArray('[data-notif-dot]');
        const notifReel = document.querySelector('[data-notif-reel]');
        const notifMeridiemEl = document.querySelector('[data-notif-meridiem]');
        const banner = document.querySelector('[data-notif-banner]');
        const bannerPro = document.querySelector('[data-notif-banner-pro]');
        if (!notifLines.length || !notifReel || !banner || !bannerPro) return;

        const rows = notifReel.children.length;
        const rollStart = 0.7;
        const rollEnd = 5.0;
        const step = (rollEnd - rollStart) / (rows - 1);

        const loop = gsap.timeline({
          repeat: -1,
          repeatDelay: 0.4,
          defaults: { ease: 'power3.inOut' },
          scrollTrigger: {
            trigger: '[data-notif-scene]',
            start: 'top 85%',
            end: 'bottom 15%',
            toggleActions: 'play pause resume pause',
          },
        });

        // Parked start — re-applied at the top of every repeat, so each
        // cycle opens identically: morning banner and Pro banner both off
        // below the screen, only the first rotator line showing, clock on
        // its first hour.
        loop
          .set(banner, { y: 120, opacity: 0 })
          .set(bannerPro, { y: 120, opacity: 0, zIndex: 3 })
          .set(notifLines, { y: 0, yPercent: 100 })
          .set(notifLines[0], { y: 0, yPercent: 0 })
          .set(notifDots, { backgroundColor: 'rgba(26,29,24,0.14)', width: 22 })
          .set(notifDots[0], { backgroundColor: '#1f5c43', width: 30 })
          .set(notifReel, { yPercent: 0 })
          // Morning notification arrives, first line of copy already up.
          .to(banner, { y: 0, opacity: 1, duration: 0.7, ease: 'back.out(1.6)' }, 0.1)
          .to({}, { duration: 1.7 }) // hold — long enough to actually read it
          // Copy rotates to its second line.
          .to(notifLines[0], { yPercent: -100, duration: 0.5 }, 2.5)
          .fromTo(notifLines[1], { yPercent: 100 }, { yPercent: 0, duration: 0.5 }, 2.5)
          .to(notifDots[0], { backgroundColor: 'rgba(26,29,24,0.14)', width: 22, duration: 0.4 }, 2.5)
          .to(notifDots[1], { backgroundColor: '#1f5c43', width: 30, duration: 0.4 }, 2.5)
          .to({}, { duration: 1.7 }, 3.0)
          // Third line (Pro) in, and the evening notification takes the
          // front slot while the morning one gets pushed back behind it.
          .to(notifLines[1], { yPercent: -100, duration: 0.5 }, 4.8)
          .fromTo(notifLines[2], { yPercent: 100 }, { yPercent: 0, duration: 0.5 }, 4.92)
          .to(notifDots[1], { backgroundColor: 'rgba(26,29,24,0.14)', width: 22, duration: 0.4 }, 4.8)
          .to(notifDots[2], { backgroundColor: '#1f5c43', width: 30, duration: 0.4 }, 4.8)
          .to(banner, { y: -14, left: 22, right: 22, scale: 0.97, opacity: 0.82, zIndex: 2, duration: 0.5 }, 4.8)
          .to(bannerPro, { y: 0, opacity: 1, duration: 0.6, ease: 'back.out(1.6)' }, 4.8)
          .to({}, { duration: 2.6 }, 5.6) // hold on the payoff state
          // Clear everything out before the loop resets, so the restart's
          // parked `.set()`s land on a state that already matches on-screen
          // instead of snapping to it.
          .to(banner, { opacity: 0, duration: 0.4 }, 8.2)
          .to(bannerPro, { y: 120, opacity: 0, duration: 0.4 }, 8.2)
          .to(notifLines[2], { yPercent: -100, duration: 0.4 }, 8.2);

        // Clock: rolls continuously underneath the morning phase, landing on
        // the final hour right as the evening notification arrives. Text
        // isn't tween-able, so the am/pm rider is a plain swap timed to
        // land a third of the way through whichever tween crosses noon —
        // reading the playhead each tick works in both scroll directions,
        // and (since `.time()` reports position within the current repeat)
        // just as well across loops.
        for (let i = 1; i < rows; i++) {
          loop.to(notifReel, { yPercent: (-100 / rows) * i, duration: step * 0.7 }, rollStart + step * (i - 1));
        }
        if (notifMeridiemEl) {
          const middayRow = Number(notifMeridiemEl.dataset.middayRow);
          const flipAt = rollStart + step * (middayRow - 1) + step * 0.33;
          loop.eventCallback('onUpdate', () => {
            notifMeridiemEl.textContent = loop.time() >= flipAt ? 'pm' : 'am';
          });
        }
      };

      // Full motion for anyone who hasn't asked for reduced motion.
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Smooth scrolling for the whole page. Created before any of the
        // ScrollTriggers below so they measure against the smoothed
        // scroller. `normalizeScroll` replaces the standalone call this
        // used to make: it keeps pinned sections in sync with momentum
        // scrolling and the mobile address bar. Touch devices stay on
        // native scrolling (smoothTouch: 0) — smoothing a finger drag
        // fights the user's own momentum.
        //
        // Elements, not selector strings: useGSAP's `scope` below resolves
        // selectors inside `.page`, and both of these are ancestors of it.
        ScrollSmoother.create({
          wrapper: wrapperRef.current,
          content: contentRef.current,
          smooth: 1.1,
          smoothTouch: 0,
          normalizeScroll: true,
          effects: true,
        });

        // Hero intro — one timeline so the whole first impression is
        // choreographed rather than a pile of independent tweens firing at
        // once. Overlaps are deliberate: the phone is already on its way in
        // while the headline is still unmasking, so the eye is handed from
        // the copy to the device instead of watching two separate events.
        // Starts paused: the loader is covering the page, so playing now
        // would burn the whole intro behind the overlay. Loader.jsx signals
        // when it has cleared.
        const heroIn = gsap.timeline({ defaults: { ease: 'power3.out' }, paused: true });
        heroIn
          // clearProps so GSAP doesn't leave an inline transform behind: it
          // outranks the stylesheet, so an interrupted intro would strand a
          // nav item off its resting position with no way to override it.
          .from(
            '[data-nav-item]',
            { y: -20, opacity: 0, duration: 0.7, stagger: 0.08, clearProps: 'all' },
            0
          )
          // The CTA pops rather than fading down with the rest of the nav.
          // Its transition is switched off first: the stylesheet transitions
          // `transform` for the hover lift, which would otherwise smear every
          // frame GSAP writes here and leave the pop mushy.
          .set('[data-nav-cta]', { transition: 'none' }, 0)
          .from(
            '[data-nav-cta]',
            {
              scale: 0.8,
              rotate: 15,
              opacity: 0,
              duration: 0.7,
              ease: 'back.out(1.7)',
              // clearProps drops the inline transform so it stops outranking
              // the stylesheet's :hover lift. The transition is restored by
              // hand rather than trusting clearProps to reach a property set
              // by a different tween — leaving `none` stuck there would kill
              // that same hover lift a second way.
              clearProps: 'all',
              onComplete() {
                this.targets().forEach((el) => el.style.removeProperty('transition'));
              },
            },
            0.32
          )
          .from('[data-hero-badge]', { y: 16, opacity: 0, duration: 0.7 }, 0.15)
          // Word-level mask reveal: each word slides up out of its own
          // clipping box, so the line assembles left to right.
          .from('[data-hw]', { yPercent: 115, duration: 1, stagger: 0.05, ease: 'power4.out' }, 0.28)
          // Rule under "never" wipes on only once the word has settled.
          .from('[data-hrule]', { scaleX: 0, duration: 0.6, ease: 'power2.inOut' }, 0.95)
          .from('[data-hero-fade]', { y: 22, opacity: 0, duration: 0.8, stagger: 0.09 }, 0.62)
          .from('[data-phone-wrap]', { xPercent: 8, y: 80, opacity: 0, duration: 1.5 }, 0.2)
          .from(
            '[data-chip]',
            { scale: 0.7, opacity: 0, duration: 0.65, stagger: 0.13, ease: 'back.out(2.2)' },
            1.05
          )
          .from('[data-hero-glow]', { opacity: 0, scale: 0.8, duration: 1.6 }, 0);

        // The loader may finish before this effect runs, so check the flag
        // it leaves behind as well as listening for the event.
        if (document.documentElement.dataset.loaded === 'true') {
          heroIn.play();
        } else {
          window.addEventListener('pantry:loaded', () => heroIn.play(), { once: true });
        }

        // Cursor parallax. Only the glow follows the pointer — it's the one
        // hero element GSAP isn't already driving on x/y, so the light can
        // drift without fighting the scroll parallax below.
        const glow = document.querySelector('[data-hero-glow]');
        const heroEl = document.querySelector('[data-hero]');
        let onHeroMove;
        if (glow && heroEl) {
          const glowX = gsap.quickTo(glow, 'x', { duration: 1.2, ease: 'power3.out' });
          const glowY = gsap.quickTo(glow, 'y', { duration: 1.2, ease: 'power3.out' });
          onHeroMove = (e) => {
            const r = heroEl.getBoundingClientRect();
            glowX((e.clientX / r.width - 0.5) * 90);
            glowY((e.clientY / r.height - 0.5) * 60);
          };
          heroEl.addEventListener('pointermove', onHeroMove);
        }

        // Copy drifts up and dissolves a little ahead of the scroll, so the
        // hero hands off to the ticker instead of sliding away rigidly.
        gsap.to('[data-hero-content]', {
          y: -70,
          opacity: 0,
          ease: 'none',
          scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: '65% top', scrub: true },
        });

        // Phone straightens out of its 3D tilt on scroll
        gsap.to('[data-phone]', {
          rotationY: -6,
          rotationX: 2,
          rotationZ: 0,
          y: 70,
          ease: 'none',
          scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: 'bottom top', scrub: true },
        });

        // Chips ride out at three different rates, so the group reads as
        // three depths rather than one sheet of stickers.
        gsap.utils.toArray('[data-chip]').forEach((c, i) => {
          gsap.to(c, {
            y: [-150, -90, -210][i % 3],
            ease: 'none',
            scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: 'bottom top', scrub: true },
          });
        });

        // Problem: pinned counter to $2,500, then stamp slams in
        const counter = { v: 0 };
        const cEl = document.querySelector('[data-counter]');
        const tlP = gsap.timeline({
          scrollTrigger: {
            trigger: '[data-problem]',
            start: 'top top',
            end: '+=1400',
            pin: true,
            scrub: true,
            anticipatePin: 1,
          },
        });
        tlP
          .to(counter, {
            v: 2500,
            duration: 3,
            ease: 'power1.inOut',
            onUpdate: () => {
              if (cEl) cEl.textContent = '$' + Math.round(counter.v).toLocaleString('en-AU');
            },
          })
          .fromTo(
            '[data-stamp]',
            { scale: 3.5, opacity: 0, rotation: 10 },
            { scale: 1, opacity: 1, rotation: -6, duration: 0.5, ease: 'power4.in' }
          )
          .to({}, { duration: 0.5 });


        const wideMM = gsap.matchMedia();

        wideMM.add('(min-width: 901px)', () => {

          const dim = { opacity: 0.3, borderLeftColor: 'rgba(244,240,228,0.2)' };
          const lit = { opacity: 1, borderLeftColor: '#6DD44E' };
          const tlR = gsap.timeline({
            scrollTrigger: {
              trigger: '[data-print-scene]',
              start: 'top top',
              end: '+=3200',
              pin: true,
              scrub: true,
              anticipatePin: 1,
            },
          });
          tlR
            // Step 01 — the phone lifts in and its camera scans the receipt.
            .fromTo(
              '[data-scan-phone]',
              { y: 40, opacity: 0, rotationX: 6 },
              { y: 0, opacity: 1, rotationX: 0, duration: 0.6, ease: 'power3.out' },
              0
            )
            .fromTo('[data-capture-scan]', { top: '-16%' }, { top: '100%', duration: 1.5, ease: 'none' }, 0.5)
            // Shutter fires, the viewfinder drops away and the parsed items
            // rise into the same screen one after another.
            .fromTo(
              '[data-capture-flash]',
              { opacity: 0 },
              { opacity: 0.85, duration: 0.1, ease: 'power2.out' },
              2.0
            )
            .to('[data-capture-flash]', { opacity: 0, duration: 0.35, ease: 'power2.in' }, 2.1)
            .to('[data-capture]', { opacity: 0, scale: 1.08, duration: 0.4, ease: 'power2.in' }, 2.1)
            .fromTo('[data-receipt-head]', { opacity: 0, y: -14 }, { opacity: 1, y: 0, duration: 0.4 }, 2.3)
            .fromTo(
              '[data-receipt-row]',
              { opacity: 0, y: 26 },
              { opacity: 1, y: 0, duration: 0.45, stagger: 0.28, ease: 'power3.out' },
              2.5
            )
            .fromTo('[data-receipt-cta]', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.4 }, 4.3)
            .to('[data-step1]', { ...lit, duration: 0.4 }, 0)
            .to('[data-step1]', { ...dim, duration: 0.4 }, 2.3)
            // Step 02 — the expiry chips land on the rows that are already in.
            .to('[data-step2]', { ...lit, duration: 0.4 }, 2.3)
            .fromTo(
              '[data-pchip]',
              { scale: 0, rotation: 20 },
              { scale: 1, rotation: 0, duration: 0.5, stagger: 0.24, ease: 'back.out(2.5)' },
              2.9
            )
            // Step 03 — the meal card rises in front of the phone.
            .to('[data-step2]', { ...dim, duration: 0.4 }, 4.7)
            .to('[data-step3]', { ...lit, duration: 0.4 }, 4.7)
            .to('[data-meal]', { yPercent: 0, y: 0, rotation: -3, duration: 1, ease: 'power3.out' }, 4.9)
            .to({}, { duration: 0.6 });

          // Notifications: pinned phone lock screen — the morning push
          // notification rises up from the bottom of the screen as you
          // scroll, while a single line of copy on the left rotates through
          // three messages in the exact same slot. Each line lives in its own
          // clipping mask: the outgoing one slides up out of view while the
          // incoming one slides up into it. The final step turns it evening: the
          // clock rolls forward to 5:30 and a second, Pro-tagged notification
          // slides into the front slot while the morning one gets pushed back
          // into a narrower, dimmer card peeking out behind it — the same
          // grouped-notification stack you'd see on a real iPhone lock screen.
          const notifLines = gsap.utils.toArray('[data-notif-line-inner]');
          const notifDots = gsap.utils.toArray('[data-notif-dot]');
          const notifReel = document.querySelector('[data-notif-reel]');
          const notifMeridiemEl = document.querySelector('[data-notif-meridiem]');
          const slide = { duration: 0.5, ease: 'power3.inOut' };
          gsap.set('[data-notif-banner]', { y: 120, opacity: 0 });
          gsap.set('[data-notif-banner-pro]', { y: 120, opacity: 0, zIndex: 3 });
          // `y: 0` clears the CSS translateY(100%) parking transform, which
          // GSAP would otherwise read as a px offset and stack underneath
          // yPercent, leaving every line one full line-height too low.
          gsap.set(notifLines, { y: 0, yPercent: 100 });
          gsap.set(notifLines[0], { y: 0, yPercent: 0 });
          gsap.set(notifDots[0], { backgroundColor: '#1f5c43', width: 30 });

          const tlN = gsap.timeline({
            scrollTrigger: {
              trigger: '[data-notif-scene]',
              start: 'top top',
              end: '+=1800',
              pin: true,
              scrub: true,
              anticipatePin: 1,
            },
          });
          tlN
            .to('[data-notif-banner]', { y: 0, opacity: 1, duration: 0.7, ease: 'back.out(1.6)' }, 0.2)
            .to(notifLines[0], { yPercent: -100, ...slide }, 1.1)
            .fromTo(notifLines[1], { yPercent: 100 }, { yPercent: 0, ...slide }, 1.22)
            .to(notifDots[0], { backgroundColor: 'rgba(26,29,24,0.14)', width: 22, duration: 0.4 }, 1.1)
            .to(notifDots[1], { backgroundColor: '#1f5c43', width: 30, duration: 0.4 }, 1.1)
            .to(notifLines[1], { yPercent: -100, ...slide }, 1.9)
            .fromTo(notifLines[2], { yPercent: 100 }, { yPercent: 0, ...slide }, 2.02)
            .to(notifDots[1], { backgroundColor: 'rgba(26,29,24,0.14)', width: 22, duration: 0.4 }, 1.9)
            .to(notifDots[2], { backgroundColor: '#1f5c43', width: 30, duration: 0.4 }, 1.9)
            .to(
              '[data-notif-banner]',
              { y: -14, left: 22, right: 22, scale: 0.97, opacity: 0.82, zIndex: 2, duration: 0.5 },
              1.9
            )
            .to('[data-notif-banner-pro]', { y: 0, opacity: 1, duration: 0.6, ease: 'back.out(1.6)' }, 1.9)
            .to({}, { duration: 0.4 }, 2.5);

          // The clock rolls the day away underneath all of that: one tween per
          // hour rather than a single continuous slide, so the reel always
          // settles on a readable time instead of parking half way between two.
          // Each hour takes about two thirds of its slot to roll and rests for
          // the remainder, and the last one lands on 5 at exactly the moment the
          // Pro notification starts sliding in.
          if (notifReel) {
            const rows = notifReel.children.length;
            const rollStart = 0.15;
            const rollEnd = 1.9;
            const step = (rollEnd - rollStart) / (rows - 1);
            for (let i = 1; i < rows; i++) {
              tlN.to(
                notifReel,
                { yPercent: (-100 / rows) * i, duration: step * 0.66, ease: 'power2.inOut' },
                rollStart + step * (i - 1)
              );
            }

            // The am/pm rider doesn't roll — it's swapped outright, half way
            // through the roll that lands on 12, so the change is hidden inside
            // the hour's own movement. Text isn't tween-able, so this reads the
            // playhead on every update and works in either scroll direction.
            if (notifMeridiemEl) {
              const middayRow = Number(notifMeridiemEl.dataset.middayRow);
              const flipAt = rollStart + step * (middayRow - 1) + step * 0.33;
              tlN.eventCallback('onUpdate', () => {
                notifMeridiemEl.textContent = tlN.time() >= flipAt ? 'pm' : 'am';
              });
            }
          }
        });

        wideMM.add('(max-width: 900px)', () => {
          // Both phones land straight on their finished state — there's no
          // pin to scrub them into view — then a light, non-pinned reveal
          // (the same pattern the feature-table rows use) plays as each
          // block scrolls into view, so the section still has some life to
          // it without ever scroll-jacking the page.
          setHowFinalState();
          buildMobileNotifLoop();

          gsap.from('.step', {
            x: -20,
            opacity: 0,
            stagger: 0.15,
            scrollTrigger: { trigger: '[data-print-scene]', start: 'top 75%', end: 'top 35%', scrub: true },
          });
          gsap.from('.receipt-stage', {
            y: 40,
            opacity: 0,
            scrollTrigger: { trigger: '.receipt-stage', start: 'top 88%', end: 'top 55%', scrub: true },
          });

          gsap.from('.notif-scene__copy', {
            y: 24,
            opacity: 0,
            scrollTrigger: { trigger: '[data-notif-scene]', start: 'top 80%', end: 'top 45%', scrub: true },
          });
          gsap.from('.notif-phone-stage', {
            y: 40,
            opacity: 0,
            scrollTrigger: { trigger: '[data-notif-scene]', start: 'top 75%', end: 'top 40%', scrub: true },
          });
        });

        // Feature comparison rows step in one at a time
        gsap.from('[data-feature-row]', {
          x: -24,
          opacity: 0,
          stagger: 0.08,
          scrollTrigger: { trigger: '[data-feature-table]', start: 'top 85%', end: 'top 30%', scrub: true },
        });

        // GSAP's context reverts the tweens above on cleanup, but the hero's
        // pointer listener is plain DOM and has to be taken down by hand.
        return () => {
          if (onHeroMove && heroEl) heroEl.removeEventListener('pointermove', onHeroMove);
        };
      });

      // Respect prefers-reduced-motion: show the finished state, skip
      // pinning/scrubbing entirely instead of just disabling easing.
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('[data-hw]', { yPercent: 0, opacity: 1 });
        gsap.set('[data-hrule]', { scaleX: 1 });
        gsap.set('[data-hero-glow]', { opacity: 1, scale: 1 });
        const cEl = document.querySelector('[data-counter]');
        if (cEl) cEl.textContent = '$2,500';
        gsap.set('[data-stamp]', { scale: 1, opacity: 1, rotation: -6 });
        setHowFinalState();
        setNotifFinalState();
        gsap.set('[data-feature-row]', { x: 0, opacity: 1 });
      });

      // Nav/footer anchors would otherwise set scrollTop instantly and
      // leave the smoother to lurch after them. Route them through the
      // smoother instead; without one (reduced motion) the browser's own
      // default is left alone.
      const onAnchorClick = (e) => {
        const link = e.target.closest?.('a[href^="#"]');
        const smoother = ScrollSmoother.get();
        if (!link || !smoother) return;
        const target = document.querySelector(link.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        smoother.scrollTo(target, true);
      };
      // Capture phase: the browser's own anchor jump otherwise beats a
      // bubble-phase handler to it, moving the document while leaving the
      // smoother's internal position at zero — the two then disagree about
      // where the page is until the next real scroll.
      document.addEventListener('click', onAnchorClick, true);

      // Custom web fonts (and any late-decoding images) can resize text
      // and boxes after ScrollTrigger's first measurement pass, which
      // desyncs every pinned/scrubbed start & end position. Re-measure
      // once everything has actually settled.
      const refresh = () => ScrollTrigger.refresh();
      document.fonts?.ready.then(refresh);
      window.addEventListener('load', refresh);

      // Belt-and-braces for the same problem: anything that changes the
      // page's total height after that initial settle — a dev-time hot
      // edit, a content tweak, a slider interaction that changes how many
      // lines a card wraps to — leaves every scrub trigger below it
      // measuring against stale positions, which reads as "kicks in late"
      // (the Features row stagger, for one, is measured off the page's
      // accumulated scroll distance). Re-measuring on any resize of the
      // scrolled content keeps every trigger honest without waiting for a
      // full reload.
      let refreshRaf = null;
      const scheduleRefresh = () => {
        if (refreshRaf) cancelAnimationFrame(refreshRaf);
        refreshRaf = requestAnimationFrame(refresh);
      };
      const resizeObserver = new ResizeObserver(scheduleRefresh);
      resizeObserver.observe(contentRef.current);

      return () => {
        document.removeEventListener('click', onAnchorClick, true);
        window.removeEventListener('load', refresh);
        resizeObserver.disconnect();
        if (refreshRaf) cancelAnimationFrame(refreshRaf);
      };
    },
    { scope: rootRef }
  );

  // ScrollSmoother requires this exact wrapper/content pair: it fixes the
  // wrapper to the viewport and transforms the content to fake the scroll.
  // Anything `position: fixed` has to stay outside the content, or the
  // transform makes it a containing block and the element scrolls away —
  // hence BackToTop sitting out here as a sibling.
  return (
    <>
      <div id="smooth-wrapper" ref={wrapperRef}>
        <div id="smooth-content" ref={contentRef}>
          <div className="page" ref={rootRef}>
            <Hero />
            <Ticker speed={40} />
            <Problem />
            <HowItWorks />
            <Notifications />
            {/* <Calculator /> */}
            <Features />
            <WaitlistCta />
            <Footer />
          </div>
        </div>
      </div>
      <BackToTop />
      <Loader />
    </>
  );
}
