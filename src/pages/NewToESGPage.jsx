import { useState } from 'react';
import { motion } from 'framer-motion';
import { PageWrapper, SEOHead } from '../components/layout';
import { Container, SectionHeading } from '../components/ui';
import { HeroSection, CTABanner, Accordion, IndexList } from '../components/shared';
import SchemaMarkup, { newToESGFaqSchema, generateWebPageSchema, generateBreadcrumbSchema } from '../components/SchemaMarkup';
import { pageMetadata } from '../config/siteMetadata';
import { variants, transitions } from '../config/motion';
import { useLanding } from '../hooks/useLanding';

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

// E, S and G side by side: the panel you point at (or tap, or tab to) opens out, the others
// fold to their letter, with the name set vertically. On phones all three are open, stacked.
const PANEL_COLOURS = ['bg-forest-deep', 'bg-accent', 'bg-indigo'];

const EsgPanels = ({ pillars }) => {
  const [open, setOpen] = useState(0);
  return (
    <div className="flex flex-col lg:flex-row gap-3 lg:h-[30rem]">
      {pillars.map((pillar, index) => {
        const isOpen = open === index;
        return (
          <motion.div
            key={pillar.title}
            tabIndex={0}
            role="group"
            aria-label={pillar.title}
            onMouseEnter={() => setOpen(index)}
            onFocus={() => setOpen(index)}
            onClick={() => setOpen(index)}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
            className={`relative overflow-hidden rounded-md text-white noise-overlay ${PANEL_COLOURS[index]}
              lg:transition-[flex-grow] lg:duration-700 lg:ease-[cubic-bezier(0.65,0,0.35,1)]
              ${isOpen ? 'lg:flex-[2.6]' : 'lg:flex-[1] cursor-pointer'}
              focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-sand-light`}
          >
            <div className="relative h-full p-8 lg:p-10 flex flex-col">
              <span aria-hidden="true" className="font-display text-8xl lg:text-9xl leading-none text-white/90">
                {pillar.title.charAt(0)}
              </span>
              {/* Folded: the name runs down the panel */}
              <span
                aria-hidden="true"
                className={`hidden lg:block absolute right-8 bottom-10 font-sans font-semibold tracking-[0.3em] uppercase text-sm text-white/70 [writing-mode:vertical-rl] transition-opacity duration-300 ${isOpen ? 'opacity-0' : 'opacity-100'}`}
              >
                {pillar.title}
              </span>
              <div className={`mt-auto lg:w-[26rem] transition-opacity duration-500 ${isOpen ? 'lg:opacity-100 lg:delay-200' : 'lg:opacity-0'}`}>
                <h3 className="font-display font-normal text-3xl mb-3">{pillar.title}</h3>
                <p className="text-white/85 leading-relaxed mb-5">{pillar.description}</p>
                <ul className="grid grid-cols-2 gap-x-6 gap-y-2 border-t border-white/20 pt-4">
                  {pillar.examples.map((example) => (
                    <li key={example} className="text-sm text-white/85 flex items-center gap-2">
                      <span aria-hidden="true" className="w-1.5 h-1.5 bg-white/70 flex-shrink-0" />
                      {example}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

const NewToESGPage = () => {
  const landing = useLanding();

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
        canonicalPath="/new-to-esg-reporting/"
      />
      <SchemaMarkup schemas={[newToESGFaqSchema, newToESGPageSchema]} />

      {/* Hero Section */}
      <HeroSection
        variant="inner"
        title="New to ESG Reporting?"
        subtitle="A plain-language introduction: what ESG covers, why it matters to your business and where to start."
        breadcrumb={[{ label: 'New to ESG?' }]}
      />

      {/* What is ESG Section: on the first screen, so in view from the start on the landing page */}
      <section className="py-20 md:py-28 bg-cream">
        <Container>
          <motion.div
            variants={variants.fadeUp}
            initial={landing ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true }}
            transition={transitions.default}
            className="grid lg:grid-cols-12 gap-10 lg:gap-16"
          >
            <SectionHeading
              title="What is ESG?"
              subtitle={
              <>
              Environmental, Social and Governance: a way of measuring and reporting how an organisation
              affects people and the planet, and how exposed it is to environmental and social risks.
              </>
              }
              align="left"
              animate={false}
              className="lg:col-span-5"
            />
            <div className="lg:col-span-6 lg:col-start-7 lg:pt-14 space-y-6 text-lg text-charcoal leading-relaxed">
              <p>
                More organisations are now required to report on sustainability, and standards such as the ISSB's
                tie it directly to financial reporting. Knowing your sustainability risks and opportunities has become
                part of ordinary strategic planning.
              </p>
              <p className="text-charcoal-light">
                When you put numbers on physical and transition risks, you can protect your assets in good time. That
                can open up green financing, better insurance terms and lower interest rates, and help you avoid
                emergency spending or stranded assets later. Good ESG performance is increasingly good business.
              </p>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Three Pillars Section */}
      <section className="py-20 md:py-28 bg-sand-light">
        <Container>
          <SectionHeading
            title="Understanding E, S and G"
            subtitle="The three areas ESG reporting covers, with examples of what is measured in each."
            layout="split"
            className="mb-12 md:mb-16"
          />
          <EsgPanels pillars={esgPillars} />
        </Container>
      </section>

      {/* Benefits Section */}
      <section className="py-20 md:py-28 bg-cream">
        <Container>
          <SectionHeading
            title="Why ESG Matters for Your Business"
            subtitle="Compliance is only part of it. Done well, ESG work pays off for the business too."
            layout="split"
            className="mb-12 md:mb-16"
          />
          <IndexList items={benefits} columns={2} />
        </Container>
      </section>

      {/* FAQ Section */}
      <section className="py-20 md:py-28 bg-sand-light">
        <Container>
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
            <SectionHeading
              title="Common Questions"
              subtitle="What organisations starting out with ESG ask us most."
              align="left"
              size="medium"
              className="lg:col-span-4"
            />
            <div className="lg:col-span-8">
              <Accordion items={faqItems} />
            </div>
          </div>
        </Container>
      </section>

      {/* Next Steps CTA */}
      <CTABanner
        title="Not sure where to start?"
        subtitle="We'll help you work out what ESG means for your business and which frameworks apply."
        ctaText="Talk to an Expert"
        ctaHref="/sustainability/#contact-and-quote"
        variant="cream"
      />
    </PageWrapper>
  );
};

export default NewToESGPage;
