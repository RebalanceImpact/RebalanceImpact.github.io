import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import { PageWrapper, SEOHead } from '../../components/layout';
import { Container, SectionHeading, Card } from '../../components/ui';
import { HeroSection, CTABanner } from '../../components/shared';
import PageContents from '../../components/page-specific/reporting/PageContents';
import TaxGuide from '../../components/page-specific/tax-accounting/TaxGuide';
import SchemaMarkup, { accountingServiceSchema, generateWebPageSchema, generateBreadcrumbSchema, generateFaqSchema } from '../../components/SchemaMarkup';
import { pageMetadata } from '../../config/siteMetadata';
import { sections } from '../../config/sections';
import {
  whoItsFor, individualServices, individualProcess, individualTaxGuide, individualKeyDates,
} from '../../data/taxAccounting';

/**
 * Freelancers & Individuals (/tax-accounting/freelancers-individuals/), laid out like the
 * RebalanceReporting page: "On this page" contents beside the sections on wide screens.
 */
const PAGE_URL = 'https://www.rebalanceimpact.com/tax-accounting/freelancers-individuals/';

const pageSchema = generateWebPageSchema({
  name: pageMetadata.freelancers.title,
  description: pageMetadata.freelancers.description,
  url: PAGE_URL,
  breadcrumb: generateBreadcrumbSchema([
    { name: 'Home', url: 'https://www.rebalanceimpact.com/' },
    { name: 'Tax & Accounting', url: 'https://www.rebalanceimpact.com/tax-accounting/' },
    { name: 'Freelancers & Individuals', url: PAGE_URL },
  ]),
});

const pageSections = [
  { id: 'who-its-for', label: "Who it's for" },
  { id: 'what-we-take-care-of', label: 'What we take care of' },
  { id: 'how-it-works', label: 'How it works' },
  { id: 'getting-your-tax-right', label: 'Getting your tax right' },
  { id: 'key-dates', label: 'Key dates' },
  { id: 'tax-faqs', label: 'Common questions' },
];

// Clears the header and the sticky contents bar when a section is opened from a link
const ANCHOR = 'scroll-mt-32 xl:scroll-mt-20';

const FreelancersPage = () => (
  <PageWrapper>
    <SEOHead
      title={pageMetadata.freelancers.title}
      description={pageMetadata.freelancers.description}
      canonicalPath="/tax-accounting/freelancers-individuals/"
    />
    <SchemaMarkup schemas={[accountingServiceSchema, pageSchema, generateFaqSchema(individualTaxGuide.faqs)]} />

    <HeroSection
      variant="inner"
      title="Tax for Freelancers & Individuals"
      subtitle="Whether you work for yourself or earn extra income on top of a salary, we make your tax simple, correct and on time."
      breadcrumb={[{ label: 'Freelancers & Individuals' }]}
      ctaText="Get a Quote"
      ctaHref={sections.taxAccounting.contactHref}
    />

    <div className="xl:grid xl:grid-cols-[15rem_minmax(0,1fr)]">
      {/* Page contents: sticky dropdown on smaller screens, sidebar on large screens */}
      <div className="xl:hidden sticky top-[var(--header-h)] z-30 bg-white/95 backdrop-blur-sm border-b border-forest/10 shadow-sm">
        <Container>
          <PageContents sections={pageSections} variant="dropdown" />
        </Container>
      </div>
      <aside className="hidden xl:block bg-cream border-r border-forest/10">
        <div className="sticky top-[calc(var(--header-h)+2rem)] px-6 py-10">
          <PageContents sections={pageSections} />
        </div>
      </aside>

      <div className="min-w-0">
        {/* Who it's for */}
        <section id="who-its-for" className={`py-20 md:py-28 bg-cream ${ANCHOR}`}>
          <Container>
            <motion.blockquote
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl mx-auto text-center mb-20"
            >
              <p className="font-display text-2xl md:text-3xl text-forest-deep leading-relaxed">
                &ldquo;Tax is not just about filing on time. It&apos;s about keeping more of what you
                earn, and never being caught off guard by SARS.&rdquo;
              </p>
            </motion.blockquote>
            <SectionHeading
              label="Who it's for"
              title="Tax help that fits how you earn"
              subtitle="We work with people whose tax goes beyond a single salary."
              className="mb-12"
            />
            <div className="grid md:grid-cols-3 gap-8">
              {whoItsFor.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <Card variant="default" padding="large" hover className="h-full">
                    <div className="w-14 h-14 rounded-xl bg-forest/10 flex items-center justify-center mb-6">
                      <item.icon className="w-7 h-7 text-forest" aria-hidden="true" />
                    </div>
                    <h3 className="font-sans font-bold text-lg text-forest-deep mb-2">{item.title}</h3>
                    <p className="text-charcoal-light">{item.description}</p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </Container>
        </section>

        {/* What we take care of */}
        <section id="what-we-take-care-of" className={`py-20 md:py-28 bg-sand-light ${ANCHOR}`}>
          <Container>
            <div className="grid lg:grid-cols-5 gap-12 items-center">
              <div className="lg:col-span-3">
                <SectionHeading
                  label="Our services"
                  title="What we take care of"
                  subtitle="Everything SARS needs from you, prepared and checked by licensed tax practitioners."
                  align="left"
                  className="mb-10"
                />
                <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
                  {individualServices.map((item, index) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.06, duration: 0.4 }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-charcoal">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
              <Card variant="filled" padding="large" className="lg:col-span-2 text-center">
                <p className="font-display text-2xl text-forest-deep leading-relaxed mb-4">
                  &ldquo;One less thing to worry about.&rdquo;
                </p>
                <p className="text-charcoal-light">
                  We keep track of your deadlines, remind you what we need and deal with SARS
                  on your behalf, so tax season is simply another month.
                </p>
              </Card>
            </div>
          </Container>
        </section>

        {/* How it works */}
        <section id="how-it-works" className={`py-20 md:py-28 bg-cream ${ANCHOR}`}>
          <Container>
            <SectionHeading
              label="Our process"
              title="How it works"
              subtitle="Four simple steps, done mostly online."
              className="mb-16"
            />
            <div className="relative">
              <div className="hidden lg:block absolute top-6 left-0 right-0 h-0.5 bg-sage/30" />
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {individualProcess.map((item, index) => (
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
                    <Card variant="default" padding="default" className="text-center h-full">
                      <h3 className="font-sans font-bold text-lg text-forest-deep mb-2">
                        {item.title}
                      </h3>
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

        {/* Getting your tax right, key dates and common questions */}
        <TaxGuide guide={individualTaxGuide} keyDates={individualKeyDates} anchorClass={ANCHOR} />
      </div>
    </div>

    <CTABanner
      title="Ready to get your tax sorted?"
      subtitle="Tell us about your situation and we'll suggest the right support."
      ctaText="Get a Quote"
    />
  </PageWrapper>
);

export default FreelancersPage;
