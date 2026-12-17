import { Link } from 'react-router-dom';
import { PageWrapper, SEOHead } from '../../components/layout';
import { CTABanner } from '../../components/shared';
import {
  HeroCarousel, FeatureCard, ValueProps, ServicesPreview, StatsSection, ContactSection,
} from '../../components/page-specific/home';
import SchemaMarkup, { organizationSchema, accountingServiceSchema, generateWebPageSchema, generateBreadcrumbSchema } from '../../components/SchemaMarkup';
import { pageMetadata } from '../../config/siteMetadata';
import { sections } from '../../config/sections';
import { stats } from '../../data/kpis';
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

// The tax work is South Africa only, so the countries figure is left out here
const taxStats = stats.filter((stat) => !/countr/i.test(stat.label));

// Screenshot of the Business Insights demo, framed like an app window
const DashboardPreview = ({ image, href }) => (
  <Link to={href} className="block group" aria-label="Open the live Business Insights demo">
    <div className="rounded-xl overflow-hidden border border-forest/10 shadow-lg bg-white">
      <div className="flex items-center gap-1.5 px-4 py-2.5 bg-sand-light border-b border-forest/10" aria-hidden="true">
        <span className="w-2.5 h-2.5 rounded-full bg-accent/70" />
        <span className="w-2.5 h-2.5 rounded-full bg-sandstone" />
        <span className="w-2.5 h-2.5 rounded-full bg-sage" />
        <span className="ml-3 text-xs font-medium text-charcoal-light">Business Insights</span>
      </div>
      <img
        src={image.src}
        alt={image.alt}
        width="1200"
        height="828"
        loading="lazy"
        className="w-full h-auto transition-transform duration-500 group-hover:scale-[1.02]"
      />
    </div>
  </Link>
);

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
        secondaryCtaText="Business Services"
        secondaryCtaHref="/tax-accounting/business-services/"
        media={<DashboardPreview image={image} href={feature.ctaHref} />}
      />
      <ValueProps items={taxValueProps} />
      <ServicesPreview
        label="Who We Help"
        title="Accounting and Tax, Your Way"
        subtitle="Whether you run a growing company, work for yourself or simply want your personal tax done right, we have you covered."
        items={whoWeHelp}
        ctaText="View Business Services"
        ctaHref="/tax-accounting/business-services/"
      />
      <StatsSection stats={taxStats} />
      <CTABanner
        title={
          <>
            Ready to get your <span className="text-forest">books in order?</span>
          </>
        }
        subtitle="Tell us about your business or your tax situation, and we'll suggest the right support."
        ctaText="Get a Quote"
        ctaHref={sections.taxAccounting.contactHref}
      />
      <ContactSection
        title="Let's Talk Numbers"
        subtitle="Whether you run a growing business, work for yourself or need help with your personal tax, tell us what you need and we'll come back to you with a quote."
      />
    </PageWrapper>
  );
};

export default TaxHomePage;
