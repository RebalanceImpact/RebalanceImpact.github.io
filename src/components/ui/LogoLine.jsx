import { motion, useReducedMotion } from 'framer-motion';
import { useSection } from '../../hooks/useSection';
import { SPROUT, LETTER_R } from './logoPaths';

const SHAPES = { leaf: SPROUT, r: LETTER_R };
// A hairline at the sizes these are shown (roughly 30 to 55rem across)
const STROKE = { leaf: 1.1, r: 1.4 };
const EASE = [0.65, 0, 0.35, 1];

/**
 * The leaf or the R from the logo as a fine outline that draws itself once, for the corners of
 * pine-green and sand panels. The leaf grows up both sides of its stem and closes in the notch
 * between its leaves; the R is drawn from its top serif to the end of its tail, then its bowl.
 * shape: 'leaf' or 'r'; by default the leaf on Sustainability pages and the R on Tax & Accounting.
 * Place and size it with className (absolute position and a width) and colour it with text-*.
 * inView: draw when scrolled to, instead of on load.
 */
const LogoLine = ({ shape, className = '', inView = false, delay = 0.3 }) => {
  const reduceMotion = useReducedMotion();
  const section = useSection();
  const name = shape || (section?.id === 'taxAccounting' ? 'r' : 'leaf');
  const { viewBox, halves, holes = [] } = SHAPES[name];

  const draw = (extraDelay, duration) => ({
    initial: reduceMotion ? false : { pathLength: 0 },
    ...(inView
      ? { whileInView: { pathLength: 1 }, viewport: { once: true, amount: 0.2 } }
      : { animate: { pathLength: 1 } }),
    transition: { duration, ease: EASE, delay: delay + extraDelay },
  });

  return (
    <svg
      aria-hidden="true"
      viewBox={viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth={STROKE[name]}
      strokeLinejoin="round"
      className={`pointer-events-none absolute ${className}`}
    >
      {halves.map((d, i) => <motion.path key={`half-${i}`} d={d} {...draw(0, 2.6)} />)}
      {holes.map((d, i) => <motion.path key={`hole-${i}`} d={d} {...draw(1.1, 1.8)} />)}
    </svg>
  );
};

/** The logo's leaf as a small solid mark, coloured with text-* and sized with a width. */
export const Sprout = ({ className = '' }) => (
  <svg aria-hidden="true" viewBox={SPROUT.viewBox} fill="currentColor" className={className}>
    <path d={SPROUT.closed} />
  </svg>
);

export default LogoLine;
