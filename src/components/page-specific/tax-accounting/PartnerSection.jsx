import { motion } from 'framer-motion';
import { Container, SectionHeading } from '../../ui';
import { taxIcons } from './icons';

/**
 * "A partner to build with": strategy and decision-making, for businesses and freelancers alike.
 * content: partnerApproach in src/data/taxAccounting.js.
 */
const PartnerSection = ({ content }) => (
  <section id="a-partner-to-build-with" className="relative overflow-hidden py-20 md:py-28 bg-forest-deep">
    {/* Arcs, as on the RebalanceReporting hero */}
    <div aria-hidden="true" className="absolute -right-40 -top-48 w-[34rem] h-[34rem] rounded-full border border-white/10" />
    <div aria-hidden="true" className="absolute -left-40 -bottom-56 w-[30rem] h-[30rem] rounded-full border border-white/5" />

    <Container className="relative">
      <SectionHeading
        label={content.label}
        title={content.title}
        subtitle={content.intro}
        theme="dark"
        className="mb-16"
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {content.points.map((point, index) => {
          const Icon = taxIcons[point.icon];
          return (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12, duration: 0.5 }}
              className="rounded-2xl bg-white/5 border border-white/10 p-6"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center mb-5">
                <Icon className="w-6 h-6 text-sandstone" aria-hidden="true" />
              </div>
              <h3 className="font-sans font-bold text-lg text-white mb-2">{point.title}</h3>
              <p className="text-sm text-sand-light/80 leading-relaxed">{point.description}</p>
            </motion.div>
          );
        })}
      </div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-16 max-w-3xl mx-auto text-center font-display text-2xl md:text-3xl text-sand-light leading-relaxed"
      >
        &ldquo;{content.quote}&rdquo;
      </motion.p>
    </Container>
  </section>
);

export default PartnerSection;
