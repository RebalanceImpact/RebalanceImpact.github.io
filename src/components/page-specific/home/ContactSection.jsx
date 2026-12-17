import { motion } from 'framer-motion';
import { Mail, MapPin } from 'lucide-react';
import { Container, SectionHeading, Card } from '../../ui';
import { ContactForm } from '../../shared';
import { contactInfo } from '../../../config/navigation';
import { variants, transitions } from '../../../config/motion';

/** Contact details and the quote form, at the end of each section home (#contact-and-quote). */
const ContactSection = ({ title = 'Start Your Journey', subtitle }) => (
  <section id="contact-and-quote" className="py-20 md:py-28 bg-cream scroll-mt-20">
    <Container>
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
        {/* Left column - Info */}
        <motion.div
          variants={variants.fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={transitions.default}
        >
          <SectionHeading
            label="Get in Touch"
            title={title}
            subtitle={subtitle}
            align="left"
            animate={false}
          />
          <div className="mt-10 space-y-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-forest/10 rounded-lg">
                <Mail className="w-6 h-6 text-forest" />
              </div>
              <div>
                <h4 className="font-semibold text-forest-deep">Email Us</h4>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="text-charcoal-light hover:text-accent transition-colors"
                >
                  {contactInfo.email}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-3 bg-forest/10 rounded-lg">
                <MapPin className="w-6 h-6 text-forest" />
              </div>
              <div>
                <h4 className="font-semibold text-forest-deep">Location</h4>
                <p className="text-charcoal-light">{contactInfo.location}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right column - Form */}
        <Card variant="default" padding="large">
          <h3 className="font-sans font-bold text-xl text-forest-deep mb-6">
            Request a Quote
          </h3>
          <ContactForm />
        </Card>
      </div>
    </Container>
  </section>
);

export default ContactSection;
