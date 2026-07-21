import { Check, X } from 'lucide-react';

const rows = [
  { label: 'Receipt Scans', free: '1 / week', pro: 'Unlimited' },
  { label: 'Meal Generations', free: '2 / week', pro: 'Unlimited' },
  { label: 'Expiry Tracking', free: true, pro: true },
  { label: 'Morning Digest', free: true, pro: true },
  { label: 'Afternoon AI Notifications', free: false, pro: true },
  { label: 'Household Members', free: false, pro: true },
  { label: 'Priority Support', free: false, pro: true },
];

function Mark({ value }) {
  if (value === false) {
    return (
      <span className="feature-table__mark feature-table__mark--no">
        <span className="feature-table__mark-icon">
          <X size={14} strokeWidth={3.25} />
        </span>
      </span>
    );
  }

  return (
    <span className="feature-table__mark feature-table__mark--yes">
      <span className="feature-table__mark-icon">
        <Check size={14} strokeWidth={3} />
      </span>
      {typeof value === 'string' && <span className="feature-table__mark-note">{value}</span>}
    </span>
  );
}

export default function Features() {
  return (
    <section id="features" className="features" data-features>
      <div className="features__inner">
        <div className="features__eyebrow eyebrow">FEATURES</div>
        <h2 className="features__title">Free vs Pro.</h2>
        <p className="features__desc">
          Start with Pantry for free, forever. When you're ready, unlock Pantry Pro for unlimited features and effortless sharing with your household.
          <br /><br />
          You can't purchase Pro on this website, download the app to get started and upgrade at any time.        </p>

        <div className="feature-table" data-feature-table>
          <div className="feature-table__row feature-table__row--head">
            <div className="feature-table__label" />
            <div className="feature-table__col feature-table__col--head feature-table__col--free">Free</div>
            <div className="feature-table__col feature-table__col--head feature-table__col--pro">
              Pro
              {/* <span className="feature-table__badge">Best value</span> */}
            </div>
          </div>

          {rows.map((row) => (
            <div className="feature-table__row" key={row.label} data-feature-row>
              <div className="feature-table__label">{row.label}</div>
              <div className="feature-table__col feature-table__col--free">
                <Mark value={row.free} />
              </div>
              <div className="feature-table__col feature-table__col--pro">
                <Mark value={row.pro} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
