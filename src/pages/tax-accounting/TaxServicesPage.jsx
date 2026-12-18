import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUp } from 'lucide-react';
import { PageWrapper, SEOHead } from '../../components/layout';
import { Container, SectionHeading, Button, InkRule, AccentStatement } from '../../components/ui';
import { Accordion, IndexList } from '../../components/shared';
import {
  AccountingAndTax, PartnerSection, AudienceToggle, MoneyFlow, ProcessSteps, KeyDates, taxIcons, ICON,
} from '../../components/page-specific/tax-accounting';
import SchemaMarkup, { accountingServiceSchema, generateWebPageSchema, generateBreadcrumbSchema, generateFaqSchema } from '../../components/SchemaMarkup';
import { pageMetadata } from '../../config/siteMetadata';
import { sections } from '../../config/sections';
import {
  SERVICES_PATH, AUDIENCE_PARAM, accountingAndTax, partnerApproach, audiences, defaultAudience,
  practiceAreas, cfoEngagement, businessFaqs,
  ownYourMoney, whoItsFor, individualServices, whatToSend, individualProcess, individualKeyDates, individualFaqs,
} from '../../data/taxAccounting';

/**
 * Services (/tax-accounting/services/). No banner: the page opens on accounting and tax side by
 * side, then "a partner to build with", then a toggle between businesses and freelancers and
 * individuals. For businesses: twelve services in three practice areas, and how a fractional CFO
 * engagement runs, as in our information pack. ?for=individuals opens on freelancers and individuals.
 * Both panels are in the page (the hidden one with the hidden attribute), so both are prerendered.
 */
const PAGE_URL = `https://www.rebalanceimpact.com${SERVICES_PATH}`;

const pageSchema = generateWebPageSchema({
  name: pageMetadata.taxServices.title,
  description: pageMetadata.taxServices.description,
  url: PAGE_URL,
  breadcrumb: generateBreadcrumbSchema([
    { name: 'Home', url: 'https://www.rebalanceimpact.com/' },
    { name: 'Tax & Accounting', url: 'https://www.rebalanceimpact.com/tax-accounting/' },
    { name: 'Services', url: PAGE_URL },
  ]),
});

const faqSchema = generateFaqSchema([...businessFaqs, ...individualFaqs]);

const fadeUp = (index = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { delay: index * 0.08, duration: 0.45 },
});

// Under each panel's questions: switch to the other panel
const SwitchPrompt = ({ text, action, onClick }) => (
  <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-4">
    <Button href={sections.taxAccounting.contactHref} variant="primary" icon={ArrowRight}>
      Get a Quote
    </Button>
    <span className="text-charcoal-light">{text}</span>
    <Button variant="outline" onClick={onClick}>
      <ArrowUp className="w-4 h-4" aria-hidden="true" />
      {action}
    </Button>
  </div>
);

// Questions: the heading on the left, the answers on the right
const FaqSection = ({ id, title, items, className, children }) => (
  <section id={id} className={`py-20 md:py-28 ${className}`}>
    <Container>
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
        <SectionHeading title={title} align="left" size="medium" className="lg:col-span-4" />
        <div className="lg:col-span-8">
          <Accordion items={items} id={id} />
          {children}
        </div>
      </div>
    </Container>
  </section>
);

// ---------------------------------------------------------------------------
// For businesses

// One practice area: its name and what it covers on the left, held in view on wide screens, and
// its four services on the right, numbered on from the area before (01 to 12 in all)
const PracticeArea = ({ area, start }) => (
  <section id={area.id} className="grid lg:grid-cols-12 gap-x-12 gap-y-8 scroll-mt-8">
    <motion.div {...fadeUp()} className="lg:col-span-4 lg:sticky lg:top-[calc(var(--header-h)+2.5rem)] self-start">
      <h3 className="font-display font-normal text-3xl md:text-4xl text-forest-deep leading-tight text-balance">{area.title}</h3>
      <p className="mt-4 text-charcoal-light leading-relaxed">{area.intro}</p>
    </motion.div>
    <div className="lg:col-span-8">
      <IndexList items={area.services} start={start} titleAs="h4" className="border-b border-forest-deep/15" />
      {area.also && <p className="mt-6 text-charcoal-light leading-relaxed">{area.also}</p>}
    </div>
  </section>
);

// Where each area's numbering starts: 1, 5, 9
const areaStarts = practiceAreas.reduce((starts, area, i) => [...starts, i ? starts[i - 1] + practiceAreas[i - 1].services.length : 1], []);

const BusinessPanel = ({ onSwitch }) => (
  <>
    <section id="business-services" className="py-20 md:py-28 bg-cream">
      <Container>
        <SectionHeading
          title="Twelve services in three practice areas"
          subtitle="From the monthly books to board-level decisions, led by a Chartered Accountant and registered tax practitioner."
          layout="split"
          className="mb-14 md:mb-20"
        />
        <div className="space-y-20 md:space-y-28">
          {practiceAreas.map((area, index) => (
            <PracticeArea key={area.id} area={area} start={areaStarts[index]} />
          ))}
        </div>
      </Container>
    </section>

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
      <SwitchPrompt text="Working for yourself instead?" action="See Freelancers & Individuals" onClick={onSwitch} />
    </FaqSection>
  </>
);

// ---------------------------------------------------------------------------
// For freelancers and individuals

const IndividualsPanel = ({ onSwitch }) => (
  <>
    {/* Your work, your money */}
    <section id="your-money" className="py-20 md:py-28 bg-cream">
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <SectionHeading title={ownYourMoney.title} subtitle={ownYourMoney.intro} align="left" className="mb-10" />
            <ol className="space-y-6">
              {ownYourMoney.points.map((point, index) => (
                <motion.li key={point.title} {...fadeUp(index * 0.5)} className="flex gap-4">
                  <span className="w-9 h-9 border border-accent text-accent font-semibold text-sm flex items-center justify-center flex-shrink-0">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-sans font-bold text-lg text-forest-deep">{point.title}</h3>
                    <p className="text-charcoal-light leading-relaxed">{point.description}</p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
          <MoneyFlow flow={ownYourMoney.flow} />
        </div>
      </Container>
    </section>

    {/* Who we work with */}
    <section id="who-its-for" className="py-20 md:py-28 bg-sand-light">
      <Container>
        <SectionHeading
          title="Who we work with"
          subtitle="People whose tax goes beyond a single salary."
          layout="split"
          className="mb-16 md:mb-20"
        />
        <div className="grid md:grid-cols-3 gap-12 md:gap-10 lg:gap-16">
          {whoItsFor.map((item, index) => {
            const Icon = taxIcons[item.icon];
            return (
              <motion.div key={item.title} {...fadeUp(index)} className={['', 'md:mt-14', 'md:mt-28'][index % 3]}>
                <Icon className={`${ICON} mb-6`} strokeWidth={1.25} aria-hidden="true" />
                <InkRule mark={false} className="mb-6" />
                <h3 className="font-sans font-bold text-lg text-forest-deep mb-2">{item.title}</h3>
                <p className="text-charcoal-light leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>

    {/* What we do, and what to send us */}
    <section id="individual-services" className="py-20 md:py-28 bg-cream">
      <Container>
        <SectionHeading
          title="What we do for freelancers and individuals"
          subtitle="Everything SARS needs from you, prepared and checked by a registered tax practitioner."
          layout="split"
          className="mb-14 md:mb-16"
        />
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <motion.ul {...fadeUp()} className="lg:col-span-7 grid sm:grid-cols-2 gap-x-10 border-t border-forest-deep/10">
            {individualServices.map((item) => (
              <li key={item} className="flex items-baseline gap-4 py-4 border-b border-forest-deep/10 text-charcoal">
                <span aria-hidden="true" className="w-3 h-px bg-accent flex-shrink-0 translate-y-[-0.3em]" />
                <span>{item}</span>
              </li>
            ))}
          </motion.ul>
          <motion.div {...fadeUp(1)} className="lg:col-span-5 relative bg-sand-light rounded-md p-8 lg:p-10 border-t-2 border-accent">
            <h3 className="font-display font-normal text-3xl text-forest-deep">{whatToSend.title}</h3>
            <p className="mt-2 text-charcoal-light">{whatToSend.intro}</p>
            <ul className="mt-6 space-y-3">
              {whatToSend.items.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span aria-hidden="true" className="mt-2 w-1.5 h-1.5 bg-accent flex-shrink-0" />
                  <span className="text-charcoal">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </Container>
    </section>

    {/* How it works */}
    <section id="how-it-works" className="py-20 md:py-28 bg-sand-light">
      <Container>
        <SectionHeading title="How it works" subtitle="Four steps, done mostly online." layout="split" className="mb-16 md:mb-20" />
        <ProcessSteps steps={individualProcess} />
      </Container>
    </section>

    <KeyDates dates={individualKeyDates} />

    <FaqSection id="individual-faqs" title="Questions from freelancers and individuals" items={individualFaqs} className="bg-sand-light">
      <SwitchPrompt text="Running a business?" action="See services for businesses" onClick={onSwitch} />
    </FaqSection>
  </>
);

// ---------------------------------------------------------------------------

const TaxServicesPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const forParam = new URLSearchParams(location.search).get(AUDIENCE_PARAM);

  // The prerendered page shows the default; ?for= switches after it loads, and when a link on
  // this page changes it (the footer's "Freelancers & Individuals", say)
  const [audience, setAudience] = useState(defaultAudience);

  useEffect(() => {
    const fromLink = audiences[forParam] ? forParam : defaultAudience;
    if (fromLink !== audience) setAudience(fromLink);
    // Only when the address changes: the toggle sets both itself
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [forParam]);

  const selectAudience = (id, { scroll = false } = {}) => {
    if (id !== audience) {
      setAudience(id);
      const params = new URLSearchParams(location.search);
      if (id === defaultAudience) params.delete(AUDIENCE_PARAM);
      else params.set(AUDIENCE_PARAM, id);
      const search = params.toString();
      // Keep the hash: a change of hash would send ScrollToTop (App.jsx) to the top of the page
      navigate({ search: search ? `?${search}` : '', hash: location.hash }, { replace: true });
    }
    if (scroll) {
      document.getElementById('choose-your-path')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <PageWrapper>
      <SEOHead
        title={pageMetadata.taxServices.title}
        description={pageMetadata.taxServices.description}
        canonicalPath={SERVICES_PATH}
      />
      <SchemaMarkup schemas={[accountingServiceSchema, pageSchema, faqSchema]} />

      {/* For everyone */}
      <AccountingAndTax content={accountingAndTax} />
      <PartnerSection content={partnerApproach} />

      {/* The toggle */}
      <section id="choose-your-path" className="py-20 md:py-24 bg-sand-light">
        <Container>
          <SectionHeading
            title="Our services"
            subtitle="Choose the one that fits you. Everything above applies to both."
            className="mb-12"
          />
          <AudienceToggle value={audience} onChange={selectAudience} />
        </Container>
      </section>

      <div id="for-business" hidden={audience !== 'business'}>
        <BusinessPanel onSwitch={() => selectAudience('individuals', { scroll: true })} />
      </div>
      <div id="for-individuals" hidden={audience !== 'individuals'}>
        <IndividualsPanel onSwitch={() => selectAudience('business', { scroll: true })} />
      </div>

    </PageWrapper>
  );
};

export default TaxServicesPage;
