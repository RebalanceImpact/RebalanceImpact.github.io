import { motion } from 'framer-motion';
import { PageWrapper, SEOHead } from '../components/layout';
import { Container, SectionHeading, Card, Button } from '../components/ui';
import { HeroSection, CTABanner, Accordion } from '../components/shared';
import SchemaMarkup, { newToESGFaqSchema, generateWebPageSchema, generateBreadcrumbSchema } from '../components/SchemaMarkup';
import { pageMetadata } from '../config/siteMetadata';
import { variants, transitions } from '../config/motion';

// New to ESG page schemas
const newToESGBreadcrumb = generateBreadcrumbSchema([
  { name: 'Home', url: 'https://www.rebalanceimpact.com/' },
  { name: 'New to ESG?', url: 'https://www.rebalanceimpact.com/new-to-esg-reporting/' }
]);

const newToESGPageSchema = generateWebPageSchema({
  name: 'New to ESG Reporting? | Beginner Guide | Rebalance Impact',
  description: 'Learn the fundamentals of ESG and integrated reporting. Understand Environmental, Social, and Governance factors and why they matter for your business.',
  url: 'https://www.rebalanceimpact.com/new-to-esg-reporting/',
  breadcrumb: newToESGBreadcrumb
});

const NewToESGPage = () => {
  const esgPillars = [
    {
      title: 'Environmental',
      description: 'Climate impact, resource use, pollution, waste management, and biodiversity.',
      examples: ['Carbon emissions', 'Energy efficiency', 'Water usage', 'Waste reduction'],
    },
    {
      title: 'Social',
      description: 'Employee relations, diversity, community impact, and human rights.',
      examples: ['Workplace safety', 'Employee wellbeing', 'Community investment', 'Supply chain labor'],
    },
    {
      title: 'Governance',
      description: 'Board structure, ethics, transparency, and risk management.',
      examples: ['Board diversity', 'Executive compensation', 'Anti-corruption', 'Data privacy'],
    },
  ];

  const benefits = [
    {
      title: 'Investor Attraction',
      description: 'ESG-focused funds represent over $40 trillion in assets globally. Strong ESG and sustainability performance opens doors to capital.',
    },
    {
      title: 'Risk Management',
      description: 'Identify and mitigate environmental and social risks before they become costly problems.',
    },
    {
      title: 'Operational Efficiency',
      description: 'Sustainability initiatives often reduce costs through energy savings and waste reduction.',
    },
    {
      title: 'Talent Attraction',
      description: 'Purpose-driven companies attract and retain top talent, especially among younger generations.',
    },
    {
      title: 'Customer Loyalty',
      description: 'Consumers increasingly prefer brands that align with their values on sustainability.',
    },
    {
      title: 'Regulatory Readiness',
      description: 'Stay ahead of evolving regulations and disclosure requirements across jurisdictions.',
    },
  ];

  const faqItems = [
    {
      question: 'How do I know if my company needs integrated reporting?',
      answer: 'Integrated reporting is necessary if you face mandatory disclosures based on your jurisdictional requirements, or if major clients require non-financial data to satisfy their own Scope 3 supply chain obligations. It is also vital for securing better capital terms, as lenders and insurers increasingly use integrated metrics to assess your resilience to environmental and systemic shocks.',
    },
    {
      question: 'What frameworks should we use?',
      answer: 'Common frameworks include the new ISSB (IFRS S1&S2) standards being adopted globally, the GRI (Global Reporting Initiative), and SASB (Sustainability Accounting Standards Board). Often a combination of frameworks is used to meet different stakeholder needs. We offer a complimentary, no-obligation consultation to help identify the most relevant ones for your industry and reporting goals.',
    },
    {
      question: 'Is ESG only for large corporations?',
      answer: 'No. While large companies often lead, SMEs are increasingly adopting sustainability practices. Many find that even simple sustainability initiatives improve efficiency and attract customers who value responsible business practices.',
    },
    {
      question: 'Where do I start?',
      answer: 'Start with two steps: Understand your (future) legal standing and conduct a Materiality Assessment to determine what data you will need to start collecting. You don’t need to report on everything at once; focus on the metrics that most significantly impact your specific industry and your financial bottom line.',
    },
  ];

  return (
    <PageWrapper>
      <SEOHead
        title={pageMetadata.newToEsg.title}
        description={pageMetadata.newToEsg.description}
        canonicalPath="/new-to-esg-reporting"
      />
      <SchemaMarkup schemas={[newToESGFaqSchema, newToESGPageSchema]} />

      {/* Hero Section */}
      <HeroSection
        variant="inner"
        title="New to ESG Reporting?"
        subtitle="A plain-language introduction: what ESG covers, why it matters to your business and where to start."
        breadcrumb={[{ label: 'New to ESG?' }]}
        backgroundClass="bg-gradient-to-br from-forest-deep via-forest to-sage"
      />

      {/* What is ESG Section */}
      <section className="py-20 md:py-28 bg-cream">
        <Container size="narrow">
          <motion.div
            variants={variants.fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={transitions.default}
            className="prose prose-lg max-w-none"
          >
            <SectionHeading
              title="What is ESG?"
              subtitle={ 
              <>
              Environmental, Social and Governance
              <br />
              A way of measuring and reporting how an organisation affects people and the planet, and how exposed it is to environmental and social risks.
              </>
              }
              className="mb-12"
            />
            <p className="text-charcoal-light text-lg leading-relaxed text-center">
              More organisations are now required to report on sustainability, and standards such as the ISSB's
              tie it directly to financial reporting. Knowing your sustainability risks and opportunities has become
              part of ordinary strategic planning.
              <br />
              <br />
              When you put numbers on physical and transition risks, you can protect your assets in good time. That
              can open up green financing, better insurance terms and lower interest rates, and help you avoid
              emergency spending or stranded assets later. Good ESG performance is increasingly good business.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Three Pillars Section */}
      <section className="py-20 md:py-28 bg-sand-light">
        <Container>
          <SectionHeading
            title="Understanding E, S and G"
            className="mb-16"
          />
          <div className="grid md:grid-cols-3 gap-8">
            {esgPillars.map((pillar, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
              >
                <Card variant="default" padding="large" className="h-full">
                  <span aria-hidden="true" className="block font-display text-6xl leading-none text-accent mb-5">
                    {pillar.title.charAt(0)}
                  </span>
                  <h3 className="font-display text-2xl text-forest-deep mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-charcoal-light mb-4">{pillar.description}</p>
                  <ul className="space-y-2">
                    {pillar.examples.map((example, i) => (
                      <li key={i} className="text-sm text-charcoal-light flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                        {example}
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Benefits Section */}
      <section className="py-20 md:py-28 bg-cream">
        <Container>
          <SectionHeading
            title="Why ESG Matters for Your Business"
            subtitle="Compliance is only part of it. Done well, ESG work pays off for the business too."
            className="mb-16"
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
              >
                <Card variant="outlined" padding="default" className="h-full">
                  <h3 className="font-sans font-bold text-lg text-forest-deep mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-charcoal-light text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ Section */}
      <section className="py-20 md:py-28 bg-sand-light">
        <Container size="narrow">
          <SectionHeading
            title="Common Questions"
            subtitle="What organisations starting out with ESG ask us most."
            className="mb-12"
          />
          <Accordion items={faqItems} />
        </Container>
      </section>

      {/* Next Steps CTA */}
      <CTABanner
        title="Not sure where to start?"
        subtitle="We'll help you work out what ESG means for your business and which frameworks apply."
        ctaText="Talk to an Expert"
        ctaHref="/sustainability/#contact-and-quote"
        variant="gradient"
      />
    </PageWrapper>
  );
};

export default NewToESGPage;
