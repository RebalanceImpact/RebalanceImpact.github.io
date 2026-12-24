import { motion, useReducedMotion } from 'framer-motion';
import { useSection } from '../../hooks/useSection';
import { isPrerender } from '../../hooks/useLanding';
import { SPROUT, LETTER_R, BOOK } from './logoPaths';

const SHAPES = { leaf: SPROUT, r: LETTER_R };
// A hairline at the sizes these are shown (roughly 30 to 55rem across)
const STROKE = { leaf: 1.1, r: 1.4 };
const EASE = [0.65, 0, 0.35, 1];
// The book's pages slow as they settle, like a book falling open
const OPEN_EASE = [0.22, 1, 0.36, 1];

// Each page swings open from the spine. Seen from the front, a page turning about the spine
// narrows towards it, so it opens by widening out from the spine. custom: when it starts.
const page = {
  closed: { scaleX: 0, opacity: 0 },
  open: (wait) => ({
    scaleX: 1,
    opacity: 1,
    transition: {
      scaleX: { duration: 1.8, ease: OPEN_EASE, delay: wait },
      opacity: { duration: 0.6, delay: wait },
    },
  }),
};

/** The open book from the logo as fine outlines of its four pages: the lower pages open first, then the top ones. */
const OpeningBook = ({ className, inView, delay, reduceMotion }) => (
  <motion.svg
    aria-hidden="true"
    viewBox={BOOK.viewBox}
    fill="none"
    stroke="currentColor"
    strokeWidth={1.2}
    strokeLinejoin="round"
    className={`pointer-events-none absolute ${className}`}
    initial={reduceMotion ? false : 'closed'}
    {...(!isPrerender && (inView ? { whileInView: 'open', viewport: { once: true, amount: 0.3 } } : { animate: 'open' }))}
  >
    {BOOK.pages.map((p) => (
      <motion.path
        key={p.id}
        d={p.d}
        // keeps the line an even hairline while the page is narrowed
        vectorEffect="non-scaling-stroke"
        // pivots on the spine: a share of the whole drawing's width, not of the page's own box
        style={{ transformBox: 'view-box', originX: BOOK.spine, originY: 0.5 }}
        variants={page}
        custom={delay + (p.layer === 'top' ? 0.45 : 0)}
      />
    ))}
  </motion.svg>
);

/**
 * The leaf, the book or the R from the logo as fine outlines, for the corners of pine-green and
 * sand panels. The leaf grows up both sides of its stem and closes in the notch between its
 * leaves; the book's pages swing open from the spine; the R is drawn from its top serif to the
 * end of its tail, then its bowl. Each moves once.
 * shape: 'leaf', 'book' or 'r'; by default the leaf on Sustainability pages and the book on
 * Tax & Accounting. Place and size it with className (absolute position and a width) and colour
 * it with text-*. inView: move when scrolled to, instead of on load.
 */
const LogoLine = ({ shape, className = '', inView = false, delay = 0.3 }) => {
  const reduceMotion = useReducedMotion();
  const section = useSection();
  const name = shape || (section?.id === 'taxAccounting' ? 'book' : 'leaf');
  if (name === 'book') {
    return <OpeningBook className={className} inView={inView} delay={delay} reduceMotion={reduceMotion} />;
  }
  const { viewBox, halves, holes = [] } = SHAPES[name];

  const draw = (extraDelay, duration) => ({
    initial: reduceMotion ? false : { pathLength: 0 },
    ...(!isPrerender && (inView
      ? { whileInView: { pathLength: 1 }, viewport: { once: true, amount: 0.2 } }
      : { animate: { pathLength: 1 } })),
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
