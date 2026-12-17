import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { PageWrapper, SEOHead } from '../../components/layout';
import { Container, SectionHeading, Card } from '../../components/ui';
import { HeroSection, CTABanner } from '../../components/shared';
import TaxGuide from '../../components/page-specific/tax-accounting/TaxGuide';
import SchemaMarkup, { accountingServiceSchema, generateWebPageSchema, generateBreadcrumbSchema, generateFaqSchema } from '../../components/SchemaMarkup';
import { pageMetadata } from '../../config/siteMetadata';
import { variants, transitions } from '../../config/motion';
import {
  businessServices, businessProcess, businessDifference, businessTaxGuide,
} from '../../data/taxAccounting';

/** Business Services (/tax-accounting/business-services/), laid out like Core Services. */
const PAGE_URL = 'https://www.rebalanceimpact.com/tax-accounting/business-services/';

const pageSchema = generateWebPageSchema({
  name: pageMetadata.businessServices.title,
  description: pageMetadata.businessServices.description,
  url: PAGE_URL,
  breadcrumb: generateBreadcrumbSchema([
    { name: 'Home', url: 'https://www.rebalanceimpact.com/' },
    { name: 'Tax & Accounting', url: 'https://www.rebalanceimpact.com/tax-accounting/' },
    { name: 'Business Services', url: PAGE_URL },
  ]),
});

const BusinessServicesPage = () => (
  <PageWrapper>
    <SEOHead
      title={pageMetadata.businessServices.title}
      description={pageMetadata.businessServices.description}
      canonicalPath="/tax-accounting/business-services/"
    />
    <SchemaMarkup schemas={[accountingServiceSchema, pageSchema, generateFaqSchema(businessTaxGuide.faqs)]} />

    <HeroSection
      variant="inner"
      title="Accounting and Tax for Growing Businesses"
      subtitle="Bookkeeping, financial statements, tax, payroll and company secretarial work, handled by Chartered Accountants and licensed tax practitioners."
      breadcrumb={[{ label: 'Business Services' }]}
    />

    {/* Services */}
    <section className="py-20 md:py-28 bg-cream">
      <Container>
        <SectionHeading
          label="Our Services"
          title="What We Offer"
          subtitle="Everything your business needs to stay compliant with SARS and CIPC, and in control of its numbers."
          className="mb-16"
        />

        <div className="space-y-16">
          {businessServices.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="grid lg:grid-cols-2 gap-12 items-center"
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
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-charcoal">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <motion.div
                className={`relative h-64 md:h-[400px] overflow-hidden rounded-2xl bg-sage/10 ${
                  index % 2 !== 0 ? 'lg:order-1' : ''
                }`}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4 }}
              >
                <img
                  src={service.image}
                  alt=""
                  className="w-full h-full object-cover shadow-xl"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-forest-deep/5 mix-blend-multiply pointer-events-none" />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>

    {/* Getting your tax right, and common questions */}
    <TaxGuide guide={businessTaxGuide} />

    {/* Process */}
    <section className="py-20 md:py-28 bg-sand-light">
      <Container>
        <SectionHeading
          label="Our Process"
          title="How We Work"
          subtitle="A clear routine, so your books, payroll and returns are always up to date."
          className="mb-16"
        />
        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-sage/30 -translate-y-1/2" />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {businessProcess.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                className="relative"
              >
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
              label="Why Rebalance Impact"
              title="The Difference We Make"
              align="left"
              animate={false}
            />
            <div className="mt-8 space-y-4">
              {businessDifference.map((item, index) => (
                <motion.div
                  key={item}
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
          <Card variant="filled" padding="large" className="text-center">
            <p className="font-display text-2xl md:text-3xl text-forest-deep leading-relaxed">
              &ldquo;We don&apos;t just file your returns — we help you understand your numbers.&rdquo;
            </p>
          </Card>
        </div>
      </Container>
    </section>

    <CTABanner
      title="Ready to get your books in order?"
      subtitle="Let's talk about how we can support your business."
      ctaText="Get a Quote"
    />
  </PageWrapper>
);

export default BusinessServicesPage;
