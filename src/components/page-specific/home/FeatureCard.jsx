import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Container, Button } from '../../ui';

const EASE = [0.16, 1, 0.3, 1];

/**
 * Highlighted offer near the top of a section home (RebalanceReporting, Business Insights):
 * the video or picture (media) large on one side, on a sheet of sand laid behind it at an
 * offset, like layered paper; the text and highlights on the other.
 */
const FeatureCard = ({
  badge,
  title,
  lead,
  text,
  highlights = [],
  ctaText,
  ctaHref,
  secondaryCtaText,
  secondaryCtaHref,
  media,
}) => (
  <section className="py-20 md:py-28 bg-cream overflow-x-clip">
    <Container>
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="relative lg:col-span-7 lg:order-2"
        >
          <motion.div
            aria-hidden="true"
            initial={{ x: 0, y: 0 }}
            whileInView={{ x: 20, y: 20 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.2 }}
            className="absolute inset-0 right-3 sm:right-0 bg-sandstone/60 rounded-md"
          />
          <div className="relative">{media}</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
          className="lg:col-span-5 lg:order-1"
        >
          <span className="inline-flex items-center gap-2.5 text-sm font-semibold text-accent mb-5">
            <span aria-hidden="true" className="w-2 h-2 bg-accent" />
            {badge}
          </span>
          <h2 className="text-4xl md:text-5xl font-display text-forest-deep leading-[1.05] mb-5 text-balance">
            {title}
          </h2>
          <p className="text-xl text-forest-deep mb-4 text-balance">
            {lead}
          </p>
          <p className="text-charcoal-light leading-relaxed mb-8">
            {text}
          </p>
          <ul className="border-t border-forest-deep/10 mb-10">
            {highlights.map((item) => (
              <li key={item} className="flex items-baseline gap-4 py-3 border-b border-forest-deep/10 text-charcoal">
                <span aria-hidden="true" className="w-3 h-px bg-accent flex-shrink-0 translate-y-[-0.3em]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-4">
            <Button href={ctaHref} variant="primary" icon={ArrowRight}>
              {ctaText}
            </Button>
            {secondaryCtaText && secondaryCtaHref && (
              <Button href={secondaryCtaHref} variant="outline">
                {secondaryCtaText}
              </Button>
            )}
          </div>
        </motion.div>
      </div>
    </Container>
  </section>
);

export default FeatureCard;
