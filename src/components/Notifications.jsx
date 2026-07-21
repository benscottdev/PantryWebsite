import { notifications } from '../data';
import PhoneFrame from './PhoneFrame';

const morning = notifications.find((n) => n.slot === 'MORNING') ?? notifications[0];
const evening = notifications.find((n) => n.slot === 'EVENING') ?? notifications[1];

// The lock-screen clock is a reel, but only the hour is on it: every hour
// between the two notifications is a row in one tall column clipped to a
// single line, and the scroll timeline rolls it from the first row to the
// last. Everything either side of the hour holds still — both notifications
// land on the half hour, so ":30" never moves, and the am/pm rider is swapped
// outright on the way past noon rather than rolled.
const CLOCK_HOURS = ['7', '8', '9', '10', '11', '12', '1', '2', '3', '4', '5'];
// Taken off the morning banner rather than hard-coded, so the one part of the
// clock that never moves can't disagree with the time that banner claims.
const CLOCK_MINUTES = morning.time.match(/:\d+/)?.[0] ?? ':30';
// Row the reel is on when the rider flips. Handed to the timeline as a data
// attribute so the hour list stays the single source of truth for it.
const MIDDAY_ROW = CLOCK_HOURS.indexOf('12');

const rotatorLines = [
  { text: 'One quiet nudge each morning.' },
  { text: "Before the day starts, not after the spinach turns." },
  { tag: 'PRO', text: ' A second nudge at dinner time, a meal built from what\u2019s about to go off.' },
];

export default function Notifications() {
  return (
    <section className="notif-scene" data-notif-scene>
      <div className="notif-scene__grid">
        <div className="notif-scene__copy">
          <div className="notif-scene__eyebrow eyebrow">NOTIFICATIONS</div>
          <h2 className="notif-scene__title">A nudge when it's actually useful.</h2>

          <div className="notif-rotator">
            {rotatorLines.map((line, i) => (
              <p className="notif-rotator__line" data-notif-line={i} key={line.text}>
                <span className="notif-rotator__inner" data-notif-line-inner>
                  {line.tag && <span className="notif-rotator__tag">{line.tag}</span>}
                  {line.text}
                </span>
              </p>
            ))}
          </div>

          <div className="notif-rotator__dots">
            {rotatorLines.map((line, i) => (
              <span className="notif-rotator__dot" data-notif-dot={i} key={line.text} />
            ))}
          </div>
        </div>

        <div className="notif-phone-stage">
          <PhoneFrame variant="lock">
            <div className="notif-phone__lock">
              <span className="notif-phone__clock">
                <span className="notif-phone__reel" data-notif-reel>
                  {CLOCK_HOURS.map((hour) => (
                    <span className="notif-phone__unit" key={hour}>
                      {hour}
                    </span>
                  ))}
                </span>
                <span className="notif-phone__unit">{CLOCK_MINUTES}</span>
                <span className="notif-phone__unit notif-phone__unit--meridiem">
                  <span className="notif-phone__meridiem" data-notif-meridiem data-midday-row={MIDDAY_ROW}>
                    am
                  </span>
                </span>
              </span>
              <span className="notif-phone__date">Today</span>
            </div>

            <div className="notif-banner" data-notif-banner>
              <img src="/assets/logo.png" alt="" className="notif-banner__logo" />
              <div className="notif-banner__text">
                <div className="notif-banner__head">
                  <span className="notif-banner__brand">Pantry</span>
                  <span className="notif-banner__time">now</span>
                </div>
                <p className="notif-banner__msg">{morning.msg}</p>
              </div>
            </div>

            <div className="notif-banner notif-banner--pro" data-notif-banner-pro>
              <img src="/assets/logo.png" alt="" className="notif-banner__logo" />
              <div className="notif-banner__text">
                <div className="notif-banner__head">
                  <span className="notif-banner__brand">Pantry</span>
                  <span className="notif-banner__time">now</span>
                </div>
                <p className="notif-banner__msg">{evening.msg}</p>
              </div>
            </div>
          </PhoneFrame>
        </div>
      </div>
    </section>
  );
}
