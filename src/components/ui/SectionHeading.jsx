import { motion } from 'framer-motion';
import { variants, transitions } from '../../config/motion';
import InkRule from './InkRule';
import { Sprout } from './LogoLine';
import { useLanding } from '../../hooks/useLanding';

/**
 * SectionHeading component: consistent section title treatment.
 *
 * Every heading carries the site's mark: a small kaba-red square on a hairline that draws in,
 * for left-aligned and split headings, or the leaf from the logo above centred ones
 * (mark={false} to drop it).
 * layout="split": the title on the left and the subtitle on the right, under a full-width rule,
 * for an asymmetric, editorial start to a section.
 * opening: for the first heading under a page's header. On the landing page it is in view from the
 * first paint instead of fading in (see useLanding).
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
  opening = false,
  className = '',
}) => {
  const landing = useLanding();
  const moves = animate && !(opening && landing);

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
      leaf: 'text-forest-light',
    },
    dark: {
      title: 'text-white',
      subtitle: 'text-sand-light/85',
      label: 'text-sandstone',
      leaf: 'text-byakuroku',
    },
  };

  const Wrapper = moves ? motion.div : 'div';
  const wrapperProps = moves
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
      {mark && align === 'center' && <Sprout className={`block mx-auto mb-5 w-8 ${themes[theme].leaf}`} />}
      {mark && align !== 'center' && <InkRule theme={theme} className="mb-6" />}
      {labelEl}
      <h2 className={titleClass}>{title}</h2>
      {subtitle && <p className={`mt-4 ${subtitleClass}`}>{subtitle}</p>}
    </Wrapper>
  );
};

export default SectionHeading;
