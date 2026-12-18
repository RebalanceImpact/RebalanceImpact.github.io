import { motion } from 'framer-motion';
import { Container, InkRule } from '../../ui';

const EASE = [0.16, 1, 0.3, 1];
// Each point sits lower than the one before, like stepping stones across a garden
const STEP_DOWN = ['', 'md:mt-16', 'md:mt-32'];

/** Three numbered selling points: items [{ number, title, description }]. */
const ValueProps = ({ items }) => (
  <section className="py-24 md:py-32 bg-cream">
    <Container>
      <div className="grid md:grid-cols-3 gap-14 md:gap-10 lg:gap-16">
        {items.map((prop, index) => (
          <motion.div
            key={prop.number}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: EASE, delay: index * 0.12 }}
            className={`group ${STEP_DOWN[index % 3]}`}
          >
            <span className="block font-display text-7xl lg:text-8xl leading-none text-byakuroku transition-colors duration-500 group-hover:text-accent">
              {prop.number}
            </span>
            <InkRule mark={false} className="mt-6 mb-6" />
            <h3 className="font-sans font-bold text-xl text-forest-deep mb-3 text-balance">
              {prop.title}
            </h3>
            <p className="text-charcoal-light leading-relaxed">
              {prop.description}
            </p>
          </motion.div>
        ))}
      </div>
    </Container>
  </section>
);

export default ValueProps;
