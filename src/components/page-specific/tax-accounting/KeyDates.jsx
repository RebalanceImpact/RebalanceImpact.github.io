import { motion } from 'framer-motion';
import { Container, SectionHeading } from '../../ui';

/**
 * Key dates in the South African tax year, as a timeline.
 * dates: individualKeyDates in src/data/taxAccounting.js (CHECK EACH YEAR).
 */
const KeyDates = ({ dates }) => (
  <section id="key-dates" className="py-20 md:py-28 bg-cream">
    <Container>
      <SectionHeading
        label="Key dates"
        title="Your tax year at a glance"
        subtitle="The South African tax year runs from 1 March to the end of February. SARS confirms the exact filing-season dates each year, and we confirm yours with you."
        className="mb-16"
      />
      <ol className="max-w-3xl mx-auto relative border-l-2 border-sandstone ml-3 md:mx-auto space-y-8">
        {dates.map((date, index) => (
          <motion.li
            key={date.title}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08, duration: 0.4 }}
            className="relative pl-8"
          >
            <span className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-accent ring-4 ring-cream" />
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">{date.month}</p>
            <h3 className="font-sans font-bold text-lg text-forest-deep">{date.title}</h3>
            <p className="text-charcoal-light">{date.description}</p>
          </motion.li>
        ))}
      </ol>
    </Container>
  </section>
);

export default KeyDates;
