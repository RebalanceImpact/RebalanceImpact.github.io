import { motion } from 'framer-motion';
import { ChevronRight, Home } from 'lucide-react';
import { Link } from 'react-router-dom';
import Container from '../ui/Container';
import LogoLine from '../ui/LogoLine';
import Button from '../ui/Button';
import { variants, transitions } from '../../config/motion';
import { useSection } from '../../hooks/useSection';

/**
 * HeroSection component - Reusable hero with variants
 * Variants: 'home' (full height), 'inner' (shorter, with breadcrumb)
 */
const HeroSection = ({
  variant = 'inner',
  title,
  subtitle,
  ctaText,
  ctaHref,
  breadcrumb,
  backgroundClass = 'bg-forest-deep',
  children,
}) => {
  const isHome = variant === 'home';
  // Breadcrumbs start at the home of the section on screen ("Sustainability › Core Services")
  const section = useSection();
  const root = section ? { label: section.label, href: section.home } : { label: 'Home', href: '/' };

  return (
    <section
      className={`
        relative overflow-hidden
        ${isHome ? 'min-h-[90vh]' : 'min-h-[40vh] md:min-h-[45vh]'}
        ${backgroundClass}
        noise-overlay
      `}
    >
      {/* A low wash of light from the lower left, like dye pooling on paper */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_0%_100%,rgb(64_122_82/0.45),transparent_60%)]" />
      {/* The leaf from the logo drawn in at the right (on Tax & Accounting pages, its book opening) */}
      <LogoLine className={section?.id === 'taxAccounting'
        ? 'text-white/15 w-[24rem] -right-20 bottom-3 md:w-[30rem] md:-right-8 xl:w-[42rem] xl:right-8'
        : 'text-white/15 w-[28rem] -right-40 -bottom-24 md:w-[44rem] md:-right-24 md:-bottom-32'} />

      {/* Content */}
      <Container
        className={`
          relative z-10
          flex flex-col justify-center
          ${isHome ? 'min-h-[90vh] pt-[var(--header-h)]' : 'min-h-[40vh] md:min-h-[45vh] pt-[calc(var(--header-h)+3rem)] pb-14'}
        `}
      >
        {/* Breadcrumb for inner pages */}
        {!isHome && breadcrumb && (
          <motion.nav
            aria-label="Breadcrumb"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="mb-8"
          >
            <ol className="flex flex-wrap items-center gap-2 text-sand-light/75 text-sm">
              <li>
                <Link
                  to={root.href}
                  className="flex items-center gap-1 hover:text-white transition-colors"
                >
                  <Home className="w-4 h-4" aria-hidden="true" />
                  <span>{root.label}</span>
                </Link>
              </li>
              {breadcrumb.map((item, index) => (
                <li key={index} className="flex items-center gap-2">
                  <ChevronRight className="w-4 h-4 opacity-50" aria-hidden="true" />
                  {item.href ? (
                    <Link
                      to={item.href}
                      className="hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span className="text-white" aria-current="page">{item.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </motion.nav>
        )}

        {/* Title */}
        <motion.h1
          variants={variants.fadeUp}
          initial="hidden"
          animate="visible"
          transition={transitions.default}
          className={`
            font-display text-white leading-[1.08] text-balance
            ${isHome ? 'text-4xl md:text-5xl lg:text-6xl xl:text-7xl' : 'text-4xl md:text-5xl lg:text-6xl'}
            ${isHome ? 'max-w-4xl' : 'max-w-4xl'}
          `}
        >
          {title}
        </motion.h1>

        {/* Subtitle, set off by a short kaba rule */}
        {subtitle && (
          <motion.div
            variants={variants.fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ ...transitions.default, delay: 0.1 }}
            className="mt-8 flex gap-5 max-w-2xl"
          >
            <span aria-hidden="true" className="mt-3.5 w-8 h-px bg-accent-soft flex-shrink-0" />
            <p
              className={`
                text-sand-light/90 font-sans leading-relaxed
                ${isHome ? 'text-lg md:text-xl' : 'text-base md:text-lg'}
              `}
            >
              {subtitle}
            </p>
          </motion.div>
        )}

        {/* CTA Button */}
        {ctaText && ctaHref && (
          <motion.div
            variants={variants.fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ ...transitions.default, delay: 0.2 }}
            className="mt-10"
          >
            <Button href={ctaHref} variant="primary" size={isHome ? 'large' : 'default'}>
              {ctaText}
            </Button>
          </motion.div>
        )}

        {/* Custom children content */}
        {children}
      </Container>
    </section>
  );
};

export default HeroSection;
