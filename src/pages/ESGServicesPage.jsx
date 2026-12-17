import { CheckCircle, ArrowRight } from 'lucide-react';
import { PageWrapper, SEOHead } from '../components/layout';
import { Container, SectionHeading, Card, Button } from '../components/ui';
import { HeroSection, CTABanner } from '../components/shared';
import SchemaMarkup, { esgServicesSchema, professionalServiceSchema, generateWebPageSchema, generateBreadcrumbSchema } from '../components/SchemaMarkup';
import { pageMetadata } from '../config/siteMetadata';
import { variants, transitions } from '../config/motion';
import { coreServices } from '../data/services';
import { motion } from 'framer-motion';

// ESG Services page schemas
const servicesBreadcrumb = generateBreadcrumbSchema([
  { name: 'Home', url: 'https://www.rebalanceimpact.com/' },
  { name: 'Core Services', url: 'https://www.rebalanceimpact.com/esg-services/' }
]);

const servicesPageSchema = generateWebPageSchema({
  name: 'Sustainability Consulting Services | Rebalance Impact',
  description: 'Consulting services including annual and sustainability reporting, climate risk assessment, data analytics and stakeholder engagement.',
  url: 'https://www.rebalanceimpact.com/esg-services/',
  breadcrumb: servicesBreadcrumb
});

const ESGServicesPage = () => {
  return (
    <PageWrapper>
      <SEOHead
        title={pageMetadata.esgServices.title}
        description={pageMetadata.esgServices.description}
        canonicalPath="/esg-services/"
      />
      <SchemaMarkup schemas={[esgServicesSchema, professionalServiceSchema, servicesPageSchema]} />

      {/* Hero Section */}
      <HeroSection
        variant="inner"
        title="Core Services"
        subtitle="Sustainability reporting, data and strategy, from a team that understands both the finance and the science."
        breadcrumb={[{ label: 'Core Services' }]}
      />

      {/* Core Services Section */}
      <section className="py-20 md:py-28 bg-cream overflow-x-clip">
        <Container>
          <SectionHeading
            title="What We Offer"
            subtitle="Reporting and disclosure, data management and strategic advice."
            className="mb-16"
          />

          <div className="space-y-16">
            {coreServices.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -24 : 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 !== 0 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={index % 2 !== 0 ? 'lg:order-2' : ''}>
                  <span className="inline-block font-display text-5xl text-sage/40 mb-4">
                    0{service.id}
                  </span>
                  <h3 className="font-display text-3xl md:text-4xl text-forest-deep mb-4">
                    {service.title}
                  </h3>
                  <p className="text-charcoal-light text-lg leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <ul className="space-y-3">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                        <span className="text-charcoal">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                {/* Replace the old <Card> block with this: */}
                <motion.div 
                  className={`relative h-64 md:h-[400px] overflow-hidden rounded-2xl bg-sage/10 ${
                    index % 2 !== 0 ? 'lg:order-1' : ''
                  }`}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.4 }}
                >
                  <img 
                    src={service.image} 
                    alt={`${service.title} - Rebalance Impact Core Services`}
                    className="w-full h-full object-cover shadow-xl"
                    loading="lazy"
                  />
                  {/* A subtle overlay to ensure the brand's 'forest' tones feel integrated */}
                  <div className="absolute inset-0 bg-forest-deep/5 mix-blend-multiply pointer-events-none" />
                </motion.div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Process Section */}
      <section className="py-20 md:py-28 bg-sand-light">
        <Container>
          <SectionHeading
            title="How We Work"
            subtitle="Four stages, from understanding where you are to putting the plan into practice."
            className="mb-16"
          />

          <div className="relative">
            {/* Timeline line */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-sage/30 -translate-y-1/2" />

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { step: 1, title: 'Discovery', description: 'Your business, the challenges you face and what you want to achieve.' },
                { step: 2, title: 'Assessment', description: 'Where you stand today, and where the gaps and opportunities are.' },
                { step: 3, title: 'Strategy', description: 'A roadmap that fits your objectives and your resources.' },
                { step: 4, title: 'Implementation', description: 'Putting the plan into practice, with support and progress checks along the way.' },
              ].map((item, index) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.5 }}
                  className="relative"
                >
                  {/* Step number */}
                  <div className="w-12 h-12 rounded-full bg-forest text-white font-bold flex items-center justify-center mx-auto mb-4 relative z-10">
                    {item.step}
                  </div>
                  <Card variant="default" padding="default" className="text-center">
                    <h4 className="font-sans font-bold text-lg text-forest-deep mb-2">
                      {item.title}
                    </h4>
                    <p className="text-charcoal-light text-sm">
                      {item.description}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 md:py-28 bg-cream">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              variants={variants.fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={transitions.default}
            >
              <SectionHeading
                title="Why Work With Us"
                align="left"
                animate={false}
              />
              <div className="mt-8 space-y-4">
                {[
                  'Experience across many industry sectors',
                  'Chartered Accountants for the financial side',
                  'Environmental Scientists for the technical side',
                  'Advice that fits how your business actually runs',
                  'Work grounded in your own data, with results you can measure',
                  'Support that continues after the first report',
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.4 }}
                    className="flex items-center gap-3"
                  >
                    <ArrowRight className="w-5 h-5 text-accent flex-shrink-0" />
                    <span className="text-charcoal">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <Card variant="filled" padding="large">
              <p className="font-display text-2xl md:text-3xl text-forest-deep leading-relaxed text-balance">
                Our Chartered Accountants and Environmental Scientists work on the same projects, so your
                reporting holds up on the numbers and on the science.
              </p>
            </Card>
          </div>
        </Container>
      </section>

      {/* CTA Banner */}
      <CTABanner
        title="Let's talk about your reporting"
        subtitle="Tell us where you are with sustainability reporting, data or strategy, and we'll suggest a sensible first step."
        ctaText="Get a Quote"
        ctaHref="/sustainability/#contact-and-quote"
      />
    </PageWrapper>
  );
};

export default ESGServicesPage;
