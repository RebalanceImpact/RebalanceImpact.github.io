import { motion } from 'framer-motion';
import { Container, SectionHeading } from '../../ui';
import { ContactForm } from '../../shared';
import { contactInfo } from '../../../config/navigation';
import { variants, transitions } from '../../../config/motion';

/** Contact details and the quote form, at the end of each section home (#contact-and-quote). */
const ContactSection = ({ title = 'Get in Touch', subtitle }) => (
  <section id="contact-and-quote" className="py-24 md:py-32 bg-cream scroll-mt-20">
    <Container>
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left column - Info */}
        <motion.div
          variants={variants.fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={transitions.default}
          className="lg:col-span-5"
        >
          <SectionHeading
            title={title}
            subtitle={subtitle}
            align="left"
            animate={false}
          />
          <dl className="mt-12 border-t border-forest-deep/15">
            <div className="grid grid-cols-[6.5rem_1fr] gap-4 py-5 border-b border-forest-deep/15">
              <dt className="text-sm text-charcoal-light pt-0.5">Email</dt>
              <dd>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="font-semibold text-forest-deep underline decoration-forest-deep/25 underline-offset-4 hover:text-accent hover:decoration-accent transition-colors"
                >
                  {contactInfo.email}
                </a>
              </dd>
            </div>
            <div className="grid grid-cols-[6.5rem_1fr] gap-4 py-5 border-b border-forest-deep/15">
              <dt className="text-sm text-charcoal-light pt-0.5">Location</dt>
              <dd className="font-semibold text-forest-deep">{contactInfo.location}</dd>
            </div>
          </dl>
        </motion.div>

        {/* Right column - Form */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="lg:col-span-7 bg-white border border-forest-deep/10 rounded-md p-8 lg:p-12"
        >
          <h3 className="font-display font-normal text-3xl text-forest-deep mb-8">
            Request a Quote
          </h3>
          <ContactForm />
        </motion.div>
      </div>
    </Container>
  </section>
);

export default ContactSection;
