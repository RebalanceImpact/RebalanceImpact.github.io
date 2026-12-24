import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

/**
 * A photograph in a frame that drifts slightly against the scroll, over a sheet of sand laid
 * behind it at an offset, like layered paper. className sizes the frame.
 */
const ParallaxImage = ({ src, alt, className = '', sheet = 'right' }) => {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduceMotion ? ['0%', '0%'] : ['-6%', '6%']);

  return (
    <div ref={ref} className="relative">
      <motion.div
        aria-hidden="true"
        initial={{ x: 0, y: 0 }}
        whileInView={{ x: sheet === 'right' ? 20 : -20, y: 20 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className={`absolute inset-0 ${sheet === 'right' ? 'right-3' : 'left-3'} sm:left-0 sm:right-0 bg-sandstone/60 rounded-md`}
      />
      <div className={`relative overflow-hidden rounded-md bg-sand-light ${className}`}>
        <motion.img
          src={src}
          alt={alt}
          loading="lazy"
          style={{ y, scale: 1.14 }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>
    </div>
  );
};

export default ParallaxImage;
