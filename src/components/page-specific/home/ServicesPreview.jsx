import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Container, Button, SectionHeading } from '../../ui';

const EASE = [0.16, 1, 0.3, 1];

/**
 * The services as an index: one ruled row each, numbered, with a wash of paper that sweeps in
 * behind the row on hover. items: [{ title, description, href }].
 */
const ServicesPreview = ({ label, title, subtitle, items, ctaText, ctaHref }) => (
  <section className="py-24 md:py-32 bg-sand-light">
    <Container>
      <SectionHeading label={label} title={title} subtitle={subtitle} layout="split" className="mb-14 md:mb-20" />
      <ol className="border-t border-forest-deep/15">
        {items.map((service, index) => (
          <motion.li
            key={service.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease: EASE, delay: index * 0.08 }}
            className="border-b border-forest-deep/15"
          >
            <Link
              to={service.href}
              className="group relative isolate grid grid-cols-[2.5rem_1fr_auto] md:grid-cols-12 gap-x-4 md:gap-x-8 gap-y-3 items-baseline py-8 md:py-10 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-sand-light"
            >
              <span
                aria-hidden="true"
                className="absolute inset-y-0 -inset-x-4 md:-inset-x-6 -z-10 origin-left scale-x-0 bg-cream transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:scale-x-100"
              />
              <span className="md:col-span-1 font-display text-xl md:text-2xl text-sage transition-colors duration-300 group-hover:text-accent">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="md:col-span-4 font-display font-normal text-2xl md:text-3xl text-forest-deep leading-tight transition-transform duration-500 group-hover:translate-x-1">
                {service.title}
              </h3>
              <p className="col-start-2 col-span-2 md:col-start-auto md:col-span-6 row-start-2 md:row-start-auto text-charcoal-light leading-relaxed">
                {service.description}
              </p>
              <span className="col-start-3 row-start-1 md:col-start-auto md:row-start-auto md:col-span-1 justify-self-end self-center w-11 h-11 rounded-full border border-forest-deep/20 flex items-center justify-center text-forest-deep transition-colors duration-300 group-hover:bg-accent group-hover:border-accent group-hover:text-white">
                <ArrowUpRight className="w-5 h-5 transition-transform duration-300 group-hover:rotate-45" aria-hidden="true" />
              </span>
            </Link>
          </motion.li>
        ))}
      </ol>
      {ctaText && ctaHref && (
        <div className="mt-12">
          <Button href={ctaHref} variant="outline">
            {ctaText}
          </Button>
        </div>
      )}
    </Container>
  </section>
);

export default ServicesPreview;
