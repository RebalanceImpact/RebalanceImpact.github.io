import { motion, useReducedMotion } from 'framer-motion';
import { useLanding } from '../../hooks/useLanding';

const EASE = [0.16, 1, 0.3, 1];

/**
 * Something near the top of a page, rising into place as the page opens.
 * On the landing page it moves with CSS (.rise-in in globals.css) from the first paint, in view all
 * along; see useLanding. On pages opened from a link inside the site it fades up with framer-motion.
 * as: the tag. y: how far it rises, in px. delay, duration: seconds. inView: on pages opened from a
 * link, wait until it is scrolled to.
 */
const Rise = ({ as = 'div', y = 16, delay = 0, duration = 0.5, inView = false, className = '', children, ...props }) => {
  const landing = useLanding();
  const reduceMotion = useReducedMotion();
  const Tag = motion[as];
  const shown = { opacity: 1, y: 0 };

  return (
    <Tag
      initial={landing || reduceMotion ? false : { opacity: 0, y }}
      {...(inView && !landing ? { whileInView: shown, viewport: { once: true } } : { animate: shown })}
      transition={{ duration, delay, ease: EASE }}
      className={landing ? `rise-in ${className}` : className}
      style={landing ? { '--rise-y': `${y}px`, animationDuration: `${duration}s`, animationDelay: `${delay}s` } : undefined}
      {...props}
    >
      {children}
    </Tag>
  );
};

export default Rise;
