import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Container, SectionHeading, Button, LogoLine } from '../../ui';
import { IndexList } from '../../shared';
import { sections } from '../../../config/sections';

/**
 * "A partner to build with": strategy and decision-making, for businesses and freelancers alike.
 * The heading and the quote button on the left, the four points as an index on the right.
 * content: partnerApproach in src/data/taxAccounting.js.
 */
const PartnerSection = ({ content }) => (
  <section id="a-partner-to-build-with" className="relative overflow-hidden py-24 md:py-32 bg-forest-deep noise-overlay">
    <LogoLine shape="r" inView className="text-white/10 w-[30rem] -right-40 -top-24 lg:w-[34rem] lg:-right-24 lg:-top-16" />

    <Container className="relative">
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading
            title={content.title}
            subtitle={content.intro}
            align="left"
            theme="dark"
          />
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-10"
          >
            <Button href={sections.taxAccounting.contactHref} variant="primary" size="large" icon={ArrowRight}>
              Get a Quote
            </Button>
          </motion.div>
        </div>

        <IndexList
          items={content.points}
          theme="dark"
          className="lg:col-span-7 border-b border-white/15"
        />
      </div>
    </Container>
  </section>
);

export default PartnerSection;
