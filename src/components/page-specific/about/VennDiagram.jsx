import { useState } from 'react';
import { motion } from 'framer-motion';
import { useScrollReveal } from '../../../hooks';

/**
 * Three overlapping circles of what the team brings; `data` holds the circles' titles and items.
 * On wider screens the circles are drawn first and their words on a layer above, each set a
 * little away from the middle, so no circle covers another's words. On phones, stacked cards.
 */
const CIRCLES = [
  {
    id: 'top',
    key: 'topCircle',
    // Tailwind's translate (the CSS translate property) leaves transform free for the scale
    position: 'top-0 left-1/2 -translate-x-1/2',
    border: 'border-forest-deep',
    nudge: 'mb-10',
    card: 'border-forest-deep',
    delay: 0,
  },
  {
    id: 'bottomLeft',
    key: 'bottomLeftCircle',
    position: 'bottom-0 left-[6%]',
    border: 'border-accent',
    nudge: 'mr-12',
    card: 'border-accent',
    delay: 0.2,
  },
  {
    id: 'bottomRight',
    key: 'bottomRightCircle',
    position: 'bottom-0 right-[6%]',
    border: 'border-sage',
    nudge: 'ml-12',
    card: 'border-sage',
    delay: 0.4,
  },
];

const circleVariants = {
  hidden: { scale: 0, opacity: 0 },
  visible: (delay) => ({
    scale: 1,
    opacity: 1,
    transition: { delay, duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  }),
};

const textVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay) => ({
    opacity: 1,
    y: 0,
    transition: { delay: delay + 0.3, duration: 0.5 },
  }),
};

const Words = ({ circle }) => (
  <>
    <h4 className="font-sans font-bold text-lg text-forest-deep mb-3">{circle.title}</h4>
    <ul className="text-sm text-charcoal-light space-y-1">
      {circle.items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  </>
);

const VennDiagram = ({ data }) => {
  const [ref, isVisible] = useScrollReveal({ threshold: 0.3 });
  const [hovered, setHovered] = useState(null);
  const state = isVisible ? 'visible' : 'hidden';

  return (
    <div ref={ref} className="relative w-full max-w-3xl mx-auto py-8">
      {/* Wider screens: the circles, then their words above them */}
      <div className="hidden md:block relative" style={{ height: '520px' }}>
        {CIRCLES.map((c) => (
          <motion.div
            key={c.id}
            custom={c.delay}
            variants={circleVariants}
            initial="hidden"
            animate={state}
            onMouseEnter={() => setHovered(c.id)}
            onMouseLeave={() => setHovered(null)}
            whileHover={{ scale: 1.06, boxShadow: '0 24px 48px -28px rgba(39, 34, 31, 0.4)' }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className={`absolute ${c.position} w-72 h-72 rounded-full border-2 ${c.border} ${
              hovered === c.id ? 'bg-sand-light' : 'bg-cream'
            } cursor-pointer transition-colors duration-300`}
            style={{ zIndex: hovered === c.id ? 3 : 1 }}
          />
        ))}
        {CIRCLES.map((c) => (
          <div
            key={`${c.id}-words`}
            className={`absolute ${c.position} w-72 h-72 z-10 pointer-events-none flex items-center justify-center p-6`}
            style={{ scale: hovered === c.id ? '1.06' : '1', transition: 'scale 0.3s ease-out' }}
          >
            <motion.div custom={c.delay} variants={textVariants} initial="hidden" animate={state} className={`text-center ${c.nudge}`}>
              <Words circle={data[c.key]} />
            </motion.div>
          </div>
        ))}
      </div>

      {/* Phones: stacked cards */}
      <div className="md:hidden space-y-6">
        {CIRCLES.map((c, index) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className={`p-6 rounded-md bg-white border border-forest-deep/10 border-l-2 ${c.card}`}
          >
            <h4 className="font-sans font-bold text-lg text-forest-deep mb-3">{data[c.key].title}</h4>
            <ul className="text-sm text-charcoal-light space-y-1">
              {data[c.key].items.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default VennDiagram;
