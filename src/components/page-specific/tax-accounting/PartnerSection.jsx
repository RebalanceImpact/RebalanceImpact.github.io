import { motion } from 'framer-motion';
import { Container, SectionHeading } from '../../ui';

/**
 * "A partner to build with": strategy and decision-making, for businesses and freelancers alike.
 * The heading on the left, the four points as a list on the right.
 * content: partnerApproach in src/data/taxAccounting.js.
 */
const PartnerSection = ({ content }) => (
  <section id="a-partner-to-build-with" className="relative overflow-hidden py-20 md:py-28 bg-forest-deep">
    {/* An arc, as on the RebalanceReporting banner */}
    <div aria-hidden="true" className="absolute -right-40 -top-48 w-[34rem] h-[34rem] rounded-full border border-white/10" />

    <Container className="relative">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
        <SectionHeading
          title={content.title}
          subtitle={content.intro}
          align="left"
          theme="dark"
          className="lg:col-span-5"
        />

        <ul className="lg:col-span-7 border-y border-white/15 divide-y divide-white/15">
          {content.points.map((point, index) => (
            <motion.li
              key={point.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="py-6 grid sm:grid-cols-[13rem_1fr] gap-1 sm:gap-8"
            >
              <h3 className="font-sans font-semibold text-lg text-white">{point.title}</h3>
              <p className="text-sand-light/80 leading-relaxed">{point.description}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </Container>
  </section>
);

export default PartnerSection;
