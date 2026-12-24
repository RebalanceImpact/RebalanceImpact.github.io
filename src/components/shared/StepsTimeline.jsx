import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

/**
 * Numbered steps on a line that inks itself in as you scroll past, each square marker filling
 * as the line reaches it. Across the page on wide screens, down the left edge on narrow ones.
 * steps: [{ title, description }] or [{ title, points: [...] }]. theme: 'light' (paper) or 'dark' (pine green).
 */
const Marker = ({ progress, at, dark }) => {
  const fill = useTransform(progress, [Math.max(0, at - 0.02), at], [0, 1]);
  return (
    <span
      aria-hidden="true"
      className={`relative z-10 block w-3.5 h-3.5 border ${dark ? 'border-accent-soft bg-forest-deep' : 'border-accent bg-cream'}`}
    >
      <motion.span
        className={`absolute inset-0 ${dark ? 'bg-accent-soft' : 'bg-accent'}`}
        style={{ opacity: fill }}
      />
    </span>
  );
};

const StepsTimeline = ({ steps, theme = 'light', className = '' }) => {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const dark = theme === 'dark';
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] });
  const still = useTransform(scrollYProgress, () => 1);
  const progress = reduceMotion ? still : scrollYProgress;

  const track = dark ? 'bg-white/20' : 'bg-forest-deep/15';
  const ink = dark ? 'bg-accent-soft' : 'bg-accent';

  return (
    <div ref={ref} className={`relative ${className}`}>
      {/* The line: across on wide screens, down the left on narrow ones */}
      <div aria-hidden="true" className={`hidden lg:block absolute left-0 right-0 top-[7px] h-px ${track}`}>
        <motion.div className={`absolute inset-0 origin-left ${ink}`} style={{ scaleX: progress }} />
      </div>
      <div aria-hidden="true" className={`lg:hidden absolute left-[7px] top-0 bottom-0 w-px ${track}`}>
        <motion.div className={`absolute inset-0 origin-top ${ink}`} style={{ scaleY: progress }} />
      </div>

      <ol className="relative grid lg:grid-cols-4 gap-12 lg:gap-10">
        {steps.map((item, index) => (
          <motion.li
            key={item.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: index * 0.08 }}
            className="relative pl-10 lg:pl-0"
          >
            <div className="absolute left-0 top-0 lg:static lg:mb-8">
              <Marker progress={progress} at={index / steps.length} dark={dark} />
            </div>
            <span className={`block font-display text-5xl leading-none mb-5 ${dark ? 'text-white/25' : 'text-byakuroku'}`}>
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className={`font-sans font-bold text-lg mb-2 ${dark ? 'text-white' : 'text-forest-deep'}`}>
              {item.title}
            </h3>
            {item.description && (
              <p className={`leading-relaxed ${dark ? 'text-sand-light/80' : 'text-charcoal-light'}`}>
                {item.description}
              </p>
            )}
            {item.points && (
              <ul className="mt-3 space-y-2.5">
                {item.points.map((point) => (
                  <li key={point} className={`flex items-baseline gap-3 leading-relaxed ${dark ? 'text-sand-light/80' : 'text-charcoal-light'}`}>
                    <span aria-hidden="true" className={`w-3 h-px flex-shrink-0 translate-y-[-0.3em] ${dark ? 'bg-accent-soft' : 'bg-accent'}`} />
                    {point}
                  </li>
                ))}
              </ul>
            )}
          </motion.li>
        ))}
      </ol>
    </div>
  );
};

export default StepsTimeline;
