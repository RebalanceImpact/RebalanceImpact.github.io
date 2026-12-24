import { PageWrapper, SEOHead } from '../../components/layout';
import { AccentStatement } from '../../components/ui';
import { ScreenshotFrame } from '../../components/shared';
import {
  HeroCarousel, FeatureCard, ValueProps, ServicesPreview, ContactSection,
} from '../../components/page-specific/home';
import { IndustryBand } from '../../components/page-specific/tax-accounting';
import SchemaMarkup, { organizationSchema, accountingServiceSchema, generateWebPageSchema, generateBreadcrumbSchema } from '../../components/SchemaMarkup';
import { pageMetadata } from '../../config/siteMetadata';
import { sections } from '../../config/sections';
import {
  SERVICES_PATH, taxHeroSlides, taxIntro, taxValueProps, taxServiceIndex, businessInsightsFeature, industries,
} from '../../data/taxAccounting';

/**
 * Tax & Accounting home (/tax-accounting/), in the order of our information pack: who we are,
 * the services in their three practice areas, Business Insights, then the industries we work with.
 */
const PAGE_URL = 'https://www.rebalanceimpact.com/tax-accounting/';

const pageSchema = generateWebPageSchema({
  name: pageMetadata.taxHome.title,
  description: pageMetadata.taxHome.description,
  url: PAGE_URL,
  breadcrumb: generateBreadcrumbSchema([
    { name: 'Home', url: 'https://www.rebalanceimpact.com/' },
    { name: 'Tax & Accounting', url: PAGE_URL },
  ]),
});

const TaxHomePage = () => {
  const { image, ...feature } = businessInsightsFeature;

  return (
    <PageWrapper>
      <SEOHead
        title={pageMetadata.taxHome.title}
        description={pageMetadata.taxHome.description}
        canonicalPath={sections.taxAccounting.home}
      />
      <SchemaMarkup schemas={[organizationSchema, accountingServiceSchema, pageSchema]} />
      <HeroCarousel slides={taxHeroSlides} />
      <ValueProps
        items={taxValueProps}
        intro={<AccentStatement size="large" className="max-w-4xl">{taxIntro}</AccentStatement>}
      />
      <ServicesPreview
        title="Our Services"
        subtitle="Twelve services in three practice areas, from the monthly books to board-level decisions, and personal tax for freelancers and individuals."
        items={taxServiceIndex}
        ctaText="See All Services"
        ctaHref={SERVICES_PATH}
      />
      <FeatureCard
        {...feature}
        secondaryCtaText="Our Services"
        secondaryCtaHref={SERVICES_PATH}
        media={
          <ScreenshotFrame
            image={{ width: 1200, height: 865, ...image }}
            label="Business Insights"
            href={feature.ctaHref}
            linkLabel="Open the live Business Insights demo"
          />
        }
      />
      <IndustryBand content={industries} />
      <ContactSection
        title="Talk to us about your books and tax"
        subtitle="Tell us whether it's for your business, your freelance work or your personal tax, and we'll come back to you with a quote."
      />
    </PageWrapper>
  );
};

export default TaxHomePage;
