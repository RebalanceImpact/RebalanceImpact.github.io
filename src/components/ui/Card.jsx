import { forwardRef } from 'react';
import { motion } from 'framer-motion';

/**
 * Card component: a sheet of paper with a hairline edge rather than a floating box.
 */
const Card = forwardRef(({
  children,
  variant = 'default',
  padding = 'default',
  hover = false,
  animate = false,
  className = '',
  as: Component = 'div',
  ...props
}, ref) => {
  const variants = {
    default: 'bg-white border border-forest-deep/10',
    elevated: 'bg-white border border-forest-deep/5 shadow-lg',
    flat: 'bg-white',
    outlined: 'bg-transparent border border-forest-deep/15',
    filled: 'bg-sand-light',
    dark: 'bg-forest-deep text-white',
  };

  const paddings = {
    none: '',
    small: 'p-4',
    default: 'p-6',
    large: 'p-8 lg:p-10',
  };

  const hoverStyles = hover
    ? 'transition-[transform,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-lg hover:border-forest-deep/20'
    : '';

  const Wrapper = animate ? motion.div : Component;
  const wrapperProps = animate
    ? {
        initial: { opacity: 0, y: 12 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
      }
    : {};

  return (
    <Wrapper
      ref={ref}
      className={`
        rounded-md
        ${variants[variant]}
        ${paddings[padding]}
        ${hoverStyles}
        ${className}
      `.trim()}
      {...wrapperProps}
      {...props}
    >
      {children}
    </Wrapper>
  );
});

Card.displayName = 'Card';

export default Card;
