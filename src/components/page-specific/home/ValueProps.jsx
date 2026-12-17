import { motion } from 'framer-motion';
import { Container } from '../../ui';
import { variants, transitions } from '../../../config/motion';

/** Three numbered selling points: items [{ number, title, description }]. */
const ValueProps = ({ items }) => (
  <section className="py-20 md:py-28 bg-cream">
    <Container>
      <motion.div
        variants={variants.staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="grid md:grid-cols-3 gap-8 lg:gap-12"
      >
        {items.map((prop, index) => (
          <motion.div
            key={prop.number}
            variants={variants.fadeUp}
            transition={{ ...transitions.default, delay: index * 0.1 }}
            className="group"
          >
            <span className="block font-display text-6xl md:text-7xl text-sage/30 mb-4 group-hover:text-accent/40 transition-colors">
              {prop.number}
            </span>
            <h3 className="font-sans font-bold text-xl text-forest-deep mb-3">
              {prop.title}
            </h3>
            <p className="text-charcoal-light leading-relaxed">
              {prop.description}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </Container>
  </section>
);

export default ValueProps;
