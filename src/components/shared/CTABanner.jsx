import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Container from '../ui/Container';
import Button from '../ui/Button';
import InkRule from '../ui/InkRule';
import { transitions } from '../../config/motion';
import { sections } from '../../config/sections';
import { useSection } from '../../hooks/useSection';

/**
 * Closing call to action: a large line of text on the left and the button on the right,
 * under the drawn rule. variant: 'paper' (sand, the default), 'cream' (for after a sand section)
 * or 'forest' (pine green).
 */
const CTABanner = ({
  title = 'Talk to us',
  subtitle,
  ctaText = 'Get a Quote',
  ctaHref,
  variant = 'paper',
}) => {
  // Without a link of its own, the button goes to the contact form of the section on screen
  const section = useSection() || sections.sustainability;
  const href = ctaHref || section.contactHref;
  const dark = variant === 'forest' || variant === 'gradient';

  return (
    <section
      className={`relative overflow-hidden py-20 md:py-28 ${
        dark ? 'bg-forest-deep noise-overlay' : variant === 'cream' ? 'bg-cream' : 'bg-sand-light'
      }`}
    >
      <Container className="relative">
        <InkRule theme={dark ? 'dark' : 'light'} className="mb-10 md:mb-14" />
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={transitions.default}
            className={`lg:col-span-7 font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-balance ${
              dark ? 'text-white' : 'text-forest-deep'
            }`}
          >
            {title}
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ ...transitions.default, delay: 0.1 }}
            className="lg:col-span-4 lg:col-start-9"
          >
            {subtitle && (
              <p className={`text-lg leading-relaxed mb-8 ${dark ? 'text-sand-light/85' : 'text-charcoal-light'}`}>
                {subtitle}
              </p>
            )}
            <Button href={href} variant={dark ? 'light' : 'primary'} size="large" icon={ArrowRight}>
              {ctaText}
            </Button>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default CTABanner;
