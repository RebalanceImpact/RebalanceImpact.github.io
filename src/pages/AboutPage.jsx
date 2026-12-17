import { PageWrapper, SEOHead } from '../components/layout';
import { Container, SectionHeading, Card } from '../components/ui';
import { HeroSection, CTABanner } from '../components/shared';
import SchemaMarkup, { organizationSchema, generateWebPageSchema, generateBreadcrumbSchema } from '../components/SchemaMarkup';
import VennDiagram from '../components/page-specific/about/VennDiagram';
import { pageMetadata } from '../config/siteMetadata';
import { variants, transitions } from '../config/motion';
import { teamExperience } from '../data/team';
import { motion } from 'framer-motion';

// About page schemas
const aboutBreadcrumb = generateBreadcrumbSchema([
  { name: 'Home', url: 'https://www.rebalanceimpact.com' },
  { name: 'About Us', url: 'https://www.rebalanceimpact.com/about-us/' }
]);

const aboutPageSchema = generateWebPageSchema({
  name: 'About Rebalance Impact | Sustainability Consulting Experts',
  description: 'Learn about Rebalance Impact - where financial expertise meets environmental science. Our team of Chartered Accountants, licensed tax practitioners and Environmental Scientists delivers practical solutions in sustainability, accounting and tax.',
  url: 'https://www.rebalanceimpact.com/about-us/',
  breadcrumb: aboutBreadcrumb
});

const AboutPage = () => {
  return (
    <PageWrapper>
      <SEOHead
        title={pageMetadata.about.title}
        description={pageMetadata.about.description}
        canonicalPath="/about-us/"
      />
      <SchemaMarkup schemas={[organizationSchema, aboutPageSchema]} />

      {/* Hero Section */}
      <HeroSection
        variant="inner"
        title="About Rebalance Impact"
        subtitle="Where financial expertise meets environmental science."
        breadcrumb={[{ label: 'About Us' }]}
      />

      {/* Mission Statement */}
      <section className="py-20 md:py-28 bg-cream">
        <Container size="narrow">
          <motion.div
            variants={variants.fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={transitions.default}
            className="text-center"
          >
            <span aria-hidden="true" className="block w-12 h-1 bg-accent rounded-full mx-auto mb-8" />
            <p className="font-display text-3xl md:text-4xl lg:text-5xl text-forest-deep leading-tight text-balance">
              Practical help, from sustainability reporting to accounting and tax, that turns technical detail
              into sound business decisions.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Our Experience Section */}
      <section className="py-20 md:py-28 bg-sand-light">
        <Container>
          <SectionHeading
            title={teamExperience.headline}
            subtitle={teamExperience.description}
            className="mb-16"
          />

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <motion.div
              variants={variants.fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={transitions.default}
              className="space-y-8"
            >
              {teamExperience.pillars.map((pillar, index) => (
                <Card
                  key={pillar.id}
                  variant="default"
                  padding="default"
                  className="border-l-4 border-forest"
                >
                  <h3 className="font-sans font-bold text-xl text-forest-deep mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-charcoal-light leading-relaxed">
                    {pillar.description}
                  </p>
                </Card>
              ))}
            </motion.div>

            {/* Venn Diagram */}
            <VennDiagram />
          </div>
        </Container>
      </section>

      {/* Team Section */}
      <section className="py-20 md:py-28 bg-cream">
        <Container>
          <SectionHeading
            title="What We Bring"
            subtitle="The skills in our team, and what each one brings to your work."
            className="mb-16"
          />

          <div className="flex flex-wrap justify-center gap-8">
            {[
              {
                title: 'Chartered Accountants',
                description: 'Financial reporting and investor communication, for sustainability work and for the accounts of growing businesses.',
              },
              {
                title: 'Licensed Tax Practitioners',
                description: 'Preparing business and personal tax returns, and representing clients with SARS on queries, audits and objections.',
              },
              {
                title: 'Environmental Scientists',
                description: 'Climate research and modelling, emissions accounting and sustainability impact analysis.',
              },
              {
                title: 'Industry Specialists',
                description: 'Sector knowledge across mining, financial services, manufacturing, retail and technology.',
              },
              {
                title: 'Data Analysts',
                description: 'Complex data analysed and presented clearly, so you can act on it.',
              },
              {
                title: 'Strategy Consultants',
                description: 'Sustainability plans that support your business strategy rather than sit beside it.',
              },
              {
                title: 'Compliance Experts',
                description: 'Regulatory requirements and reporting standards, and how they apply to you.',
              },
            ].map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="w-full md:w-[calc(50%-1rem)] lg:w-[calc((100%-4rem)/3)]"
              >
                <Card
                  variant="default"
                  padding="default"
                  className="h-full"
                >
                  <div className="w-10 h-1 bg-accent mb-4 rounded-full" />
                  <h3 className="font-sans font-bold text-lg text-forest-deep mb-2">
                    {member.title}
                  </h3>
                  <p className="text-charcoal-light text-sm leading-relaxed">
                    {member.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA Banner */}
      <CTABanner
        title="Work with us"
        subtitle="Tell us what you're working on, in sustainability, accounting or tax, and we'll take it from there."
        ctaText="Get in Touch"
        variant="forest"
      />
    </PageWrapper>
  );
};

export default AboutPage;
