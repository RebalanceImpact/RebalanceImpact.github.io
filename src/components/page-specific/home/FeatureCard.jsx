import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { Container, Button } from '../../ui';
import { variants } from '../../../config/motion';

/**
 * Highlighted offer near the top of a section home (RebalanceReporting, Business Insights):
 * text and highlights on one side, a video or picture (media) on the other.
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
  <section className="py-12 bg-cream border-b border-forest/10">
    <Container>
      <motion.div
        variants={variants.fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="bg-white rounded-2xl p-8 md:p-10 shadow-sm border border-forest/10 relative overflow-hidden grid lg:grid-cols-2 gap-8 lg:gap-12 items-center"
      >
        {/* Decorative left accent */}
        <div className="absolute top-0 left-0 w-2 h-full bg-accent" />

        <div>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-accent/15 text-accent-hover font-semibold text-xs rounded-full tracking-wider uppercase">
              {badge}
            </span>
          </div>
          <h2 className="text-2xl md:text-3xl font-display text-forest-deep leading-tight mb-3 text-balance">
            {title}
          </h2>
          <p className="text-lg text-forest-deep font-medium mb-3">
            {lead}
          </p>
          <p className="text-charcoal-light leading-relaxed mb-6">
            {text}
          </p>
          <ul className="space-y-2 mb-8">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-3 text-charcoal">
                <CheckCircle className="w-5 h-5 text-forest flex-shrink-0" />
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
        </div>

        <div className="order-first lg:order-last">
          {media}
        </div>
      </motion.div>
    </Container>
  </section>
);

export default FeatureCard;
