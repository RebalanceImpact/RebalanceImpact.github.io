import { motion } from 'framer-motion';
import { PageWrapper, SEOHead } from '../../components/layout';
import { Container, SectionHeading, AccentStatement } from '../../components/ui';
import { IndexList, JumpLinks } from '../../components/shared';
import { TaxPageOpener, ProcessSteps, FaqSection, OtherPagePrompt } from '../../components/page-specific/tax-accounting';
import SchemaMarkup, { accountingServiceSchema, generateWebPageSchema, generateBreadcrumbSchema, generateFaqSchema } from '../../components/SchemaMarkup';
import { pageMetadata } from '../../config/siteMetadata';
import { useLanding } from '../../hooks/useLanding';
import { BUSINESS_PATH, FREELANCERS_PATH, businessPage, practiceAreas, cfoEngagement, businessFaqs } from '../../data/taxAccounting';

/**
 * For businesses (/tax-accounting/businesses/). No banner: the page opens on twelve services in
 * three practice areas, with a link to each area at the top, then how a fractional CFO engagement
 * runs, as in our information pack, and questions from businesses.
 */
const SITE = 'https://www.rebalanceimpact.com';
const PAGE_URL = `${SITE}${BUSINESS_PATH}`;

const pageSchema = generateWebPageSchema({
  name: pageMetadata.taxBusinesses.title,
  description: pageMetadata.taxBusinesses.description,
  url: PAGE_URL,
  breadcrumb: generateBreadcrumbSchema([
    { name: 'Home', url: `${SITE}/` },
    { name: 'Tax & Accounting', url: `${SITE}/tax-accounting/` },
    { name: 'For Businesses', url: PAGE_URL },
  ]),
});

const faqSchema = generateFaqSchema(businessFaqs);

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.45 },
};

// One practice area: its name and what it covers on the left, held in view on wide screens, and
// its four services on the right, numbered on from the area before (01 to 12 in all). The first
// area's name is on the first screen, so on the landing page it is in view from the start.
const PracticeArea = ({ area, start }) => {
  const opening = useLanding() && start === 1;

  return (
    <section id={area.id} className="grid lg:grid-cols-12 gap-x-12 gap-y-8 scroll-mt-8">
      <motion.div {...fadeUp} {...(opening && { initial: false })} className="lg:col-span-4 lg:sticky lg:top-[calc(var(--header-h)+2.5rem)] self-start">
        <h2 className="font-display font-normal text-3xl md:text-4xl text-forest-deep leading-tight text-balance">{area.title}</h2>
        <p className="mt-4 text-charcoal-light leading-relaxed">{area.intro}</p>
      </motion.div>
      <div className="lg:col-span-8">
        <IndexList items={area.services} start={start} titleAs="h3" className="border-b border-forest-deep/15" />
        {area.also && <p className="mt-6 text-charcoal-light leading-relaxed">{area.also}</p>}
      </div>
    </section>
  );
};

// Where each area's numbering starts: 1, 5, 9
const areaStarts = practiceAreas.reduce((starts, area, i) => [...starts, i ? starts[i - 1] + practiceAreas[i - 1].services.length : 1], []);

const areaJumps = practiceAreas.map((area) => ({ title: area.title, description: area.summary, href: `#${area.id}` }));

const TaxBusinessPage = () => (
  <PageWrapper>
    <SEOHead
      title={pageMetadata.taxBusinesses.title}
      description={pageMetadata.taxBusinesses.description}
      canonicalPath={BUSINESS_PATH}
    />
    <SchemaMarkup schemas={[accountingServiceSchema, pageSchema, faqSchema]} />

    <TaxPageOpener id="business-services" title={businessPage.title} intro={businessPage.intro}>
      <JumpLinks items={areaJumps} layout="row" label="Practice areas" className="mb-20 md:mb-28" />
      <div className="space-y-20 md:space-y-28">
        {practiceAreas.map((area, index) => (
          <PracticeArea key={area.id} area={area} start={areaStarts[index]} />
        ))}
      </div>
    </TaxPageOpener>

    <section id="fractional-cfo" className="py-20 md:py-28 bg-sand-light">
      <Container>
        <SectionHeading
          title={cfoEngagement.title}
          subtitle={cfoEngagement.subtitle}
          layout="split"
          className="mb-16 md:mb-20"
        />
        <ProcessSteps steps={cfoEngagement.phases} />
        <AccentStatement size="small" className="mt-20 md:mt-24 max-w-2xl">
          {cfoEngagement.note}
        </AccentStatement>
      </Container>
    </section>

    <FaqSection id="business-faqs" title="Questions from businesses" items={businessFaqs} className="bg-cream">
      <OtherPagePrompt text="Working for yourself instead?" linkText="Tax for freelancers and individuals" href={FREELANCERS_PATH} />
    </FaqSection>
  </PageWrapper>
);

export default TaxBusinessPage;
