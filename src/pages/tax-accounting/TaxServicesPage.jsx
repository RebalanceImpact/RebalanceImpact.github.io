import { PageWrapper, SEOHead } from '../../components/layout';
import { Container, SectionHeading } from '../../components/ui';
import { AccountingAndTax, PartnerSection, AudienceLinks } from '../../components/page-specific/tax-accounting';
import SchemaMarkup, { accountingServiceSchema, generateWebPageSchema, generateBreadcrumbSchema } from '../../components/SchemaMarkup';
import { pageMetadata } from '../../config/siteMetadata';
import { SERVICES_PATH, accountingAndTax, partnerApproach, audiences } from '../../data/taxAccounting';

/**
 * Services (/tax-accounting/services/). No banner: the page opens on accounting and tax side by
 * side, with links beside the heading to the page for businesses and the one for freelancers and
 * individuals. Then "a partner to build with", and both audiences again, with links into their pages.
 */
const SITE = 'https://www.rebalanceimpact.com';
const PAGE_URL = `${SITE}${SERVICES_PATH}`;

const pageSchema = generateWebPageSchema({
  name: pageMetadata.taxServices.title,
  description: pageMetadata.taxServices.description,
  url: PAGE_URL,
  breadcrumb: generateBreadcrumbSchema([
    { name: 'Home', url: `${SITE}/` },
    { name: 'Tax & Accounting', url: `${SITE}/tax-accounting/` },
    { name: 'Services', url: PAGE_URL },
  ]),
});

const audienceJumps = audiences.map((audience) => ({ title: audience.label, description: audience.jump, href: audience.href }));

const TaxServicesPage = () => (
  <PageWrapper>
    <SEOHead
      title={pageMetadata.taxServices.title}
      description={pageMetadata.taxServices.description}
      canonicalPath={SERVICES_PATH}
    />
    <SchemaMarkup schemas={[accountingServiceSchema, pageSchema]} />

    <AccountingAndTax content={accountingAndTax} links={audienceJumps} />
    <PartnerSection content={partnerApproach} />

    <section id="our-services" className="py-20 md:py-28 bg-sand-light">
      <Container>
        <SectionHeading
          title="Our services"
          subtitle="One page for businesses and one for freelancers and individuals. Everything above applies to both."
          layout="split"
          className="mb-12 md:mb-16"
        />
        <AudienceLinks audiences={audiences} />
      </Container>
    </section>
  </PageWrapper>
);

export default TaxServicesPage;
