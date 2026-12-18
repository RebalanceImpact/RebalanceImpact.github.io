import { PageWrapper, SEOHead } from '../components/layout';
import { Container, SectionHeading } from '../components/ui';
import { HeroSection, CTABanner, IndexList } from '../components/shared';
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
        <Container>
          <motion.div
            variants={variants.fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={transitions.default}
            className="grid lg:grid-cols-12"
          >
            <span aria-hidden="true" className="block w-2 h-2 bg-accent mb-8 lg:col-span-12" />
            <p className="lg:col-span-10 font-display text-3xl md:text-5xl lg:text-6xl text-forest-deep leading-[1.1] text-balance">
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
            layout="split"
            className="mb-16"
          />

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <IndexList items={teamExperience.pillars} className="border-b border-forest-deep/15" />

            {/* Venn Diagram */}
            <VennDiagram />
          </div>
        </Container>
      </section>

      {/* Team Section */}
      <section className="py-20 md:py-28 bg-cream">
        <Container>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-[calc(var(--header-h)+3rem)]">
            <SectionHeading
              title="What We Bring"
              subtitle="The skills in our team, and what each one brings to your work."
              align="left"
            />
          </div>

          <IndexList className="lg:col-span-7 border-b border-forest-deep/15" items={[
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
            ]} />
          </div>
        </Container>
      </section>

      {/* CTA Banner */}
      <CTABanner
        title="Work with us"
        subtitle="Tell us what you're working on, in sustainability, accounting or tax, and we'll take it from there."
        ctaText="Get in Touch"
      />
    </PageWrapper>
  );
};

export default AboutPage;
