import { motion, useReducedMotion } from 'framer-motion';
import { Sprout } from './LogoLine';
import Rise from './Rise';
import { useLanding, isPrerender } from '../../hooks/useLanding';

const EASE = [0.65, 0, 0.35, 1];

const THEMES = {
  light: { rule: 'bg-forest-deep/25', leaf: 'text-forest-light', text: 'text-forest-deep', note: 'text-charcoal-light' },
  dark: { rule: 'bg-white/25', leaf: 'text-byakuroku', text: 'text-white', note: 'text-sand-light/80' },
};

const SIZES = {
  small: { text: 'text-xl md:text-2xl leading-snug', pad: 'px-7 py-8 md:px-10 md:py-9', leaf: 'w-8 left-6' },
  medium: { text: 'text-2xl md:text-[1.75rem] leading-snug', pad: 'px-7 py-9 md:px-10 md:py-11', leaf: 'w-9 left-7' },
  large: { text: 'text-3xl md:text-4xl lg:text-5xl leading-[1.2]', pad: 'px-7 py-10 md:px-12 md:py-14 lg:px-16 lg:py-16', leaf: 'w-12 left-8 md:left-11 lg:left-14' },
};

// Each rule of the frame draws in after the one before: across the top, down the right side,
// back along the bottom and up the left, like a pen going round once.
const rule = (axis, delay) => ({
  hidden: { [axis]: 0 },
  visible: { [axis]: 1, transition: { duration: 0.75, ease: EASE, delay } },
});
const grow = {
  hidden: { scale: 0, opacity: 0 },
  visible: { scale: 1, opacity: 1, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.3 } },
};
const rise = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 } },
};

/**
 * An accent paragraph: a short statement set large in a light weight, inside a fine frame that
 * draws itself in when it is scrolled to. The rules run a little past each corner, like drafting
 * lines, and the leaf from the logo grows out of the top rule.
 * size: 'small', 'medium' or 'large'. theme: 'light' (on paper) or 'dark' (on pine green).
 * note: a smaller line under the statement.
 * opening: for a statement right under a page's title. On the landing page its text is in view from
 * the first paint (see useLanding), and only the frame draws itself in.
 * Not a blockquote: the site's global styles turn a blockquote's parent into a grid (see the prose
 * styles in globals.css).
 */
const AccentStatement = ({ children, note, size = 'medium', theme = 'light', opening = false, className = '' }) => {
  const reduceMotion = useReducedMotion();
  const landing = useLanding();
  const t = THEMES[theme];
  const s = SIZES[size];
  // With reduced motion it still has to be told to show: the page was saved with it hidden
  const play = {
    initial: reduceMotion ? false : 'hidden',
    whileInView: isPrerender ? undefined : 'visible',
    viewport: { once: true, amount: 0.4 },
  };
  const text = (
    <>
      <p className={`font-sans font-light tracking-[-0.01em] text-balance ${s.text} ${t.text}`}>{children}</p>
      {note && <p className={`mt-5 text-base md:text-lg leading-relaxed ${t.note}`}>{note}</p>}
    </>
  );

  return (
    <motion.div {...play} className={`relative mt-6 ${className}`}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <motion.span variants={rule('scaleX', 0)} className={`absolute top-0 -left-3 -right-3 h-px origin-left ${t.rule}`} />
        <motion.span variants={rule('scaleY', 0.55)} className={`absolute right-0 -top-3 -bottom-3 w-px origin-top ${t.rule}`} />
        <motion.span variants={rule('scaleX', 0.95)} className={`absolute bottom-0 -left-3 -right-3 h-px origin-right ${t.rule}`} />
        <motion.span variants={rule('scaleY', 1.35)} className={`absolute left-0 -top-3 -bottom-3 w-px origin-bottom ${t.rule}`} />
        {/* The leaf stands on the top rule, its stem on the line */}
        <motion.span variants={grow} className={`absolute bottom-full -mb-px origin-[43%_100%] ${s.leaf}`}>
          <Sprout className={`block w-full ${t.leaf}`} />
        </motion.span>
      </div>
      {opening && landing
        ? <Rise delay={0.2} duration={0.8} className={`relative ${s.pad}`}>{text}</Rise>
        : <motion.div variants={rise} className={`relative ${s.pad}`}>{text}</motion.div>}
    </motion.div>
  );
};

export default AccentStatement;
