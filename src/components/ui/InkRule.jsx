import { motion, useReducedMotion } from 'framer-motion';
import { isPrerender } from '../../hooks/useLanding';

/**
 * A hairline that draws itself in from the left when it scrolls into view, with a small
 * kaba-red square at its start, like a seal on a scroll. The site's recurring section mark.
 * theme: 'light' (on paper) or 'dark' (on pine green). mark: false for the line alone.
 */
const InkRule = ({ theme = 'light', mark = true, className = '' }) => {
  const reduceMotion = useReducedMotion();
  const line = theme === 'dark' ? 'bg-white/20' : 'bg-forest-deep/15';
  const square = theme === 'dark' ? 'bg-accent-soft' : 'bg-accent';

  return (
    <div aria-hidden="true" className={`relative h-px ${className}`}>
      <motion.span
        className={`absolute inset-0 origin-left ${line}`}
        initial={reduceMotion ? false : { scaleX: 0 }}
        whileInView={isPrerender ? undefined : { scaleX: 1 }}
        viewport={{ once: true, amount: 1 }}
        transition={{ duration: 1.2, ease: [0.65, 0, 0.35, 1] }}
      />
      {mark && (
        <span className={`absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 ${square}`} />
      )}
    </div>
  );
};

export default InkRule;
