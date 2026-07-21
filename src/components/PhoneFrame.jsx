// The one phone shell used everywhere on the site — hero, how-it-works
// scanner, notifications lock screen. Anything that differs between them
// (size, tilt, screen background) is a `device--*` modifier; the bezel,
// side buttons and camera island are always identical.

// The hero phone is tilted in 3D, so it needs real thickness. Flat side
// faces can't follow the shell's corner radius — they stop short and leave
// a visible notch where two faces should meet around the curve — so the
// slab is built instead from a stack of copies of the whole rounded
// silhouette, each a fraction deeper in Z. Their union is a prism with
// correctly curved corners. At this tilt the step works out to well under
// a pixel of lateral offset, so the stack reads as solid, not as layers.
const EDGE_SLICES = 18;

const edgeSlices = Array.from({ length: EDGE_SLICES }, (_, i) => (
  <span
    key={i}
    className="device__edge"
    aria-hidden="true"
    style={{
      // 0 at the front chamfer, 1 at the back — drives the shading.
      '--edge-t': (i / (EDGE_SLICES - 1)).toFixed(3),
      transform: `translateZ(calc(var(--device-depth) / -${EDGE_SLICES} * ${i + 1}))`,
    }}
  />
));

export default function PhoneFrame({ variant, screenClass = '', children, ...rest }) {
  return (
    <div className={`device device--${variant}`} {...rest}>
      {variant === 'hero' && edgeSlices}

      <span className="device__btn device__btn--silent" />
      <span className="device__btn device__btn--vol-up" />
      <span className="device__btn device__btn--vol-down" />
      <span className="device__btn device__btn--power" />

      <div className={`device__screen ${screenClass}`.trim()}>
        <span className="device__island" />
        {children}
      </div>
    </div>
  );
}
