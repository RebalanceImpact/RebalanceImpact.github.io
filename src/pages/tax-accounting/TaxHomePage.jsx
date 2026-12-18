import { PageWrapper, SEOHead } from '../../components/layout';
import { ScreenshotFrame } from '../../components/shared';
import {
  HeroCarousel, FeatureCard, ValueProps, ServicesPreview, ContactSection,
} from '../../components/page-specific/home';
import SchemaMarkup, { organizationSchema, accountingServiceSchema, generateWebPageSchema, generateBreadcrumbSchema } from '../../components/SchemaMarkup';
import { pageMetadata } from '../../config/siteMetadata';
import { sections } from '../../config/sections';
import { taxHeroSlides, businessInsightsFeature, taxValueProps, whoWeHelp } from '../../data/taxAccounting';

/** Tax & Accounting home (/tax-accounting/), laid out like the Sustainability home. */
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
      <FeatureCard
        {...feature}
        secondaryCtaText="Our Services"
        secondaryCtaHref="/tax-accounting/services/"
        media={
          <ScreenshotFrame
            image={{ width: 1200, height: 842, ...image }}
            label="Business Insights"
            href={feature.ctaHref}
            linkLabel="Open the live Business Insights demo"
          />
        }
      />
      <ValueProps items={taxValueProps} />
      <ServicesPreview
        title="Who We Help"
        subtitle="Growing companies, people who work for themselves, and individuals who want their personal tax done properly."
        items={whoWeHelp}
        ctaText="View Our Services"
        ctaHref="/tax-accounting/services/"
      />
      <ContactSection
        title="Talk to us about your books and tax"
        subtitle="Tell us whether it's for your business, your freelance work or your personal tax, and we'll come back to you with a quote."
      />
    </PageWrapper>
  );
};

export default TaxHomePage;
