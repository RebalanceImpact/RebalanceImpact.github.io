import { PageWrapper, SEOHead } from '../components/layout';
import { Container, SectionHeading, AccentStatement } from '../components/ui';
import { HeroSection, CTABanner, IndexList } from '../components/shared';
import SchemaMarkup, { organizationSchema, generateWebPageSchema, generateBreadcrumbSchema } from '../components/SchemaMarkup';
import VennDiagram from '../components/page-specific/about/VennDiagram';
import { pageMetadata } from '../config/siteMetadata';
import { useSection } from '../hooks/useSection';
import { aboutContent } from '../data/team';

const SITE = 'https://www.rebalanceimpact.com';

// Each section has its own About Us, written for the work done there, at its own address.
const pages = {
  sustainability: {
    path: '/about-us/',
    meta: pageMetadata.about,
    trail: [],
    schemaName: 'About Rebalance Impact | Sustainability',
  },
  taxAccounting: {
    path: '/tax-accounting/about-us/',
    meta: pageMetadata.taxAbout,
    trail: [{ name: 'Tax & Accounting', url: `${SITE}/tax-accounting/` }],
    schemaName: 'About Rebalance Impact | Tax & Accounting',
  },
};

const AboutPage = () => {
  const sectionId = useSection()?.id === 'taxAccounting' ? 'taxAccounting' : 'sustainability';
  const page = pages[sectionId];
  const content = aboutContent[sectionId];
  const pageSchema = generateWebPageSchema({
    name: page.schemaName,
    description: page.meta.description,
    url: `${SITE}${page.path}`,
    breadcrumb: generateBreadcrumbSchema([
      { name: 'Home', url: SITE },
      ...page.trail,
      { name: 'About Us', url: `${SITE}${page.path}` },
    ]),
  });

  return (
    <PageWrapper>
      <SEOHead title={page.meta.title} description={page.meta.description} canonicalPath={page.path} />
      <SchemaMarkup schemas={[organizationSchema, pageSchema]} />

      {/* Hero Section */}
      <HeroSection
        variant="inner"
        title="About Rebalance Impact"
        subtitle={content.subtitle}
        breadcrumb={[{ label: 'About Us' }]}
      />

      {/* Mission Statement */}
      <section className="py-20 md:py-28 bg-cream">
        <Container>
          <AccentStatement opening size="large" className="max-w-4xl">
            {content.mission}
          </AccentStatement>
        </Container>
      </section>

      {/* Our Experience Section */}
      <section className="py-20 md:py-28 bg-sand-light">
        <Container>
          <SectionHeading title="Our Experience" layout="split" className="mb-16" />

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <IndexList items={content.pillars} className="border-b border-forest-deep/15" />

            {/* Venn Diagram */}
            <VennDiagram data={content.venn} />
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

          <IndexList className="lg:col-span-7 border-b border-forest-deep/15" items={content.team} />
          </div>
        </Container>
      </section>

      {/* CTA Banner */}
      <CTABanner
        title="Work with us"
        subtitle={content.ctaSubtitle}
        ctaText="Get in Touch"
      />
    </PageWrapper>
  );
};

export default AboutPage;
