import { CalendarDays, ChefHat, Clock, Wallet, Check, ScanLine } from 'lucide-react';
import { receiptItems, receiptMeta } from '../data';
import CategoryIcon from './CategoryIcon';
import PhoneFrame from './PhoneFrame';

const variantClass = {
  urgent: 'receipt__chip receipt__chip--urgent',
  soon: 'receipt__chip receipt__chip--soon',
  fine: 'receipt__chip receipt__chip--fine',
};

const subtotal = receiptItems.reduce((sum, item) => sum + item.price, 0);

// Ragged line lengths for the unreadable paper slip in the viewfinder.
const paperLineWidths = [72, 54, 81, 63, 48, 76, 58, 68, 51];

export default function HowItWorks() {
  return (
    <section id="how" className="how" data-print-scene>
      <div className="how__grid">
        <div>
          <div className="how__eyebrow eyebrow">HOW IT WORKS</div>

          <div className="step" data-step1>
            <div className="step__num">01</div>
            <h3 className="step__title">Upload your receipt</h3>
            <p className="step__desc">
              Take a photo or upload an image of your grocery receipt.
            </p>
          </div>

          <div className="step" data-step2>
            <div className="step__num">02</div>
            <h3 className="step__title">Confirm the contents</h3>
            <p className="step__desc">
              Every item gets a realistic expiry timeframe estimate (based of CSIRO where possible).
            </p>
          </div>

          <div className="step" data-step3>
            <div className="step__num">03</div>
            <h3 className="step__title">Use it before you bin it</h3>
            <p className="step__desc">
              Daily digest notifcations paired with AI meal generation means you have no reason to waste your food!
            </p>
          </div>
        </div>

        {/* All three steps happen on one phone: the camera scans the paper
            receipt, the parsed items animate in on the same screen, then the
            meal card rises in front of it. */}
        <div className="receipt-stage">
          <PhoneFrame variant="scan" data-scan-phone>
            <div className="scan-phone__status">
              <span>9:41</span>
              <span className="scan-phone__status-icons">
                <i />
                <i />
                <i />
              </span>
            </div>

            {/* Layer 1 — camera viewfinder */}
            <div className="capture" data-capture>
              <div className="capture__frame">
                <span className="capture__corner capture__corner--tl" />
                <span className="capture__corner capture__corner--tr" />
                <span className="capture__corner capture__corner--bl" />
                <span className="capture__corner capture__corner--br" />

                <div className="capture__paper">
                  <div className="capture__paper-head">{receiptMeta.store}</div>
                  <div className="capture__paper-sub">{receiptMeta.date}</div>
                  {paperLineWidths.map((width, i) => (
                    <div className="capture__paper-line" key={i}>
                      <span style={{ width: `${width}%` }} />
                      <span />
                    </div>
                  ))}
                  <div className="capture__paper-total">
                    <span />
                    <span />
                  </div>
                </div>

                <div className="capture__scan" data-capture-scan />
              </div>

              {/* <div className="capture__bar">
                <span className="capture__hint">
                  <ScanLine size={13} strokeWidth={2.5} />
                  Reading {receiptMeta.totalItems} items
                </span>
                <span className="capture__shutter" />
              </div> */}
            </div>

            {/* Layer 2 — the parsed items, on the same screen */}
            <div className="receipt" data-receipt>
              <div className="receipt__header" data-receipt-head>
                <div className="receipt__header-store">
                  <strong>{receiptMeta.store}</strong>
                  <span>
                    <CalendarDays size={12.5} strokeWidth={2.5} />
                    {receiptMeta.date}
                  </span>
                </div>
                <div className="receipt__header-amount">
                  <strong>${subtotal.toFixed(2)}</strong>
                  <span>Receipt total · ${receiptMeta.total.toFixed(2)}</span>
                  <span>{receiptMeta.totalItems} items</span>
                </div>
              </div>

              <div className="receipt__list">
                {receiptItems.map((item) => (
                  <div className="receipt__row" key={item.name} data-receipt-row>
                    <span className="receipt__row-check">
                      <Check size={11} strokeWidth={3} />
                    </span>
                    <CategoryIcon category={item.category} icon={item.icon} />
                    <div className="receipt__row-text">
                      <span className="receipt__row-name">{item.name}</span>
                      <span className="receipt__row-meta">
                        {item.location} · ${item.price.toFixed(2)}
                      </span>
                    </div>
                    <span className={variantClass[item.variant]} data-pchip>
                      {item.tag}
                    </span>
                  </div>
                ))}
              </div>

              <button type="button" className="receipt__cta" data-receipt-cta>
                Track {receiptItems.length} groceries
              </button>
            </div>

            {/* Shutter flash, fired between the two layers */}
            <div className="scan-phone__flash" data-capture-flash />
          </PhoneFrame>

          <div className="meal-card" data-meal>
            <div className="meal-card__top">
              <span className="meal-card__eyebrow">Tonight's suggestion</span>
              <span className="meal-card__icon">
                <ChefHat size={20} strokeWidth={2} />
              </span>
            </div>
            <div className="meal-card__title">Garlic Chicken Kievs</div>
            <div className="meal-card__meta">
              <span>
                <Clock size={14} strokeWidth={2.25} />
                25 min
              </span>
              <span>
                <Wallet size={14} strokeWidth={2.25} />
                Saves $18.50
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
