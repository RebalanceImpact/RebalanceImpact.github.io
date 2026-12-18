import { motion } from 'framer-motion';
import { variants, transitions } from '../../config/motion';
import InkRule from './InkRule';

/**
 * SectionHeading component: consistent section title treatment.
 *
 * Every heading carries the site's mark: a small kaba-red square, on a hairline that draws in
 * for left-aligned and split headings, on its own above centred ones (mark={false} to drop it).
 * layout="split": the title on the left and the subtitle on the right, under a full-width rule,
 * for an asymmetric, editorial start to a section.
 */
const SectionHeading = ({
  title,
  subtitle,
  label,
  align = 'center',
  size = 'default',
  theme = 'light',
  layout = 'stack',
  mark = true,
  animate = true,
  className = '',
}) => {
  const alignments = {
    left: 'text-left',
    center: 'text-center mx-auto',
    right: 'text-right ml-auto',
  };

  const sizes = {
    small: {
      title: 'text-2xl md:text-3xl',
      subtitle: 'text-base md:text-lg',
      label: 'text-xs',
    },
    medium: {
      title: 'text-3xl md:text-4xl',
      subtitle: 'text-base md:text-lg',
      label: 'text-sm',
    },
    default: {
      title: 'text-3xl md:text-4xl lg:text-5xl',
      subtitle: 'text-lg md:text-xl',
      label: 'text-sm',
    },
    large: {
      title: 'text-4xl md:text-5xl lg:text-6xl',
      subtitle: 'text-xl md:text-2xl',
      label: 'text-sm',
    },
  };

  const themes = {
    light: {
      title: 'text-forest-deep',
      subtitle: 'text-charcoal-light',
      label: 'text-accent',
      square: 'bg-accent',
    },
    dark: {
      title: 'text-white',
      subtitle: 'text-sand-light/85',
      label: 'text-sandstone',
      square: 'bg-accent-soft',
    },
  };

  const Wrapper = animate ? motion.div : 'div';
  const wrapperProps = animate
    ? {
        initial: 'hidden',
        whileInView: 'visible',
        viewport: { once: true, amount: 0.3 },
        variants: variants.fadeUp,
        transition: transitions.default,
      }
    : {};

  const labelEl = label && (
    <span
      className={`
        block mb-3
        font-sans font-semibold uppercase tracking-widest
        ${sizes[size].label}
        ${themes[theme].label}
      `}
    >
      {label}
    </span>
  );

  const titleClass = `
    font-display font-normal leading-[1.1] text-balance
    ${sizes[size].title}
    ${themes[theme].title}
  `;

  const subtitleClass = `
    font-sans leading-relaxed
    ${sizes[size].subtitle}
    ${themes[theme].subtitle}
  `;

  if (layout === 'split') {
    return (
      <Wrapper className={className} {...wrapperProps}>
        {mark && <InkRule theme={theme} className="mb-8 md:mb-10" />}
        <div className="grid lg:grid-cols-12 gap-x-12 gap-y-4 items-end">
          <div className="lg:col-span-7">
            {labelEl}
            <h2 className={titleClass}>{title}</h2>
          </div>
          {subtitle && (
            <p className={`lg:col-span-5 lg:pb-1 ${subtitleClass}`}>{subtitle}</p>
          )}
        </div>
      </Wrapper>
    );
  }

  return (
    <Wrapper
      className={`max-w-3xl ${alignments[align]} ${className}`}
      {...wrapperProps}
    >
      {mark && align === 'center' && (
        <span aria-hidden="true" className={`block mx-auto mb-5 w-2 h-2 ${themes[theme].square}`} />
      )}
      {mark && align !== 'center' && <InkRule theme={theme} className="mb-6" />}
      {labelEl}
      <h2 className={titleClass}>{title}</h2>
      {subtitle && <p className={`mt-4 ${subtitleClass}`}>{subtitle}</p>}
    </Wrapper>
  );
};

export default SectionHeading;
