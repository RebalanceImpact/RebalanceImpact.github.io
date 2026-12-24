import { motion } from 'framer-motion';
import { Container, InkRule } from '../../ui';

const EASE = [0.16, 1, 0.3, 1];
// Each point sits lower than the one before, like stepping stones across a garden.
// Three points step down across the row; four pair up on tablets and step down on wide screens.
const STEP_DOWN = {
  3: ['', 'md:mt-16', 'md:mt-32'],
  4: ['', 'md:mt-16 lg:mt-12', 'lg:mt-24', 'md:mt-16 lg:mt-36'],
};
const GRID = {
  3: 'md:grid-cols-3 gap-14 md:gap-10 lg:gap-16',
  4: 'md:grid-cols-2 lg:grid-cols-4 gap-14 md:gap-x-12 md:gap-y-16 lg:gap-10',
};

/**
 * Numbered selling points: items [{ number, title, description }], three or four of them.
 * intro: an optional lead above them, such as an AccentStatement.
 */
const ValueProps = ({ items, intro }) => {
  const count = items.length === 4 ? 4 : 3;
  return (
    <section className="py-24 md:py-32 bg-cream">
      <Container>
        {intro && <div className="mb-20 md:mb-24">{intro}</div>}
        <div className={`grid ${GRID[count]}`}>
          {items.map((prop, index) => (
            <motion.div
              key={prop.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, ease: EASE, delay: index * 0.12 }}
              className={`group ${STEP_DOWN[count][index % count]}`}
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
};

export default ValueProps;
