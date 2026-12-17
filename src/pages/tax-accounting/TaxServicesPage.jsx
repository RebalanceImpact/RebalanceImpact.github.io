import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUp, CheckCircle } from 'lucide-react';
import { PageWrapper, SEOHead } from '../../components/layout';
import { Container, SectionHeading, Card, Button } from '../../components/ui';
import { CTABanner, Accordion } from '../../components/shared';
import {
  AccountingAndTax, PartnerSection, AudienceToggle, MoneyFlow, ProcessSteps, KeyDates, taxIcons, ICON,
} from '../../components/page-specific/tax-accounting';
import SchemaMarkup, { accountingServiceSchema, generateWebPageSchema, generateBreadcrumbSchema, generateFaqSchema } from '../../components/SchemaMarkup';
import { pageMetadata } from '../../config/siteMetadata';
import {
  SERVICES_PATH, AUDIENCE_PARAM, accountingAndTax, partnerApproach, audiences, defaultAudience,
  businessServices, businessProcess, businessFaqs,
  ownYourMoney, whoItsFor, individualServices, whatToSend, individualProcess, individualKeyDates, individualFaqs,
} from '../../data/taxAccounting';

/**
 * Services (/tax-accounting/services/). No banner: the page opens on accounting and tax side by
 * side, then "a partner to build with", then a toggle between businesses and freelancers and
 * individuals. /tax-accounting/services/?for=individuals opens on freelancers and individuals.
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
  <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
    <p className="text-charcoal-light">{text}</p>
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

const ServiceBox = ({ service, index }) => {
  const Icon = taxIcons[service.icon];
  return (
    <motion.div {...fadeUp(index % 2)}>
      <Card variant="default" padding="large" className="h-full">
        <Icon className={`${ICON} mb-6`} strokeWidth={1.5} aria-hidden="true" />
        <h3 className="font-display text-2xl md:text-3xl text-forest-deep mb-3">{service.title}</h3>
        <p className="text-charcoal-light leading-relaxed mb-6">{service.description}</p>
        <ul className="space-y-3">
          {service.features.map((feature) => (
            <li key={feature} className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" aria-hidden="true" />
              <span className="text-charcoal">{feature}</span>
            </li>
          ))}
        </ul>
      </Card>
    </motion.div>
  );
};

const BusinessPanel = ({ onSwitch }) => (
  <>
    <section id="business-services" className="py-20 md:py-28 bg-cream">
      <Container>
        <SectionHeading
          title="What we do for businesses"
          subtitle="Your books, tax, payroll and company records, kept up to date by one team that also helps you plan."
          className="mb-14"
        />
        <div className="grid md:grid-cols-2 gap-8">
          {businessServices.map((service, index) => (
            <ServiceBox key={service.title} service={service} index={index} />
          ))}
        </div>
      </Container>
    </section>

    <section id="how-we-work" className="py-20 md:py-28 bg-sand-light">
      <Container>
        <SectionHeading
          title="How we work with you"
          subtitle="A steady rhythm through the year, so your books are always current and your decisions well informed."
          className="mb-14"
        />
        <ProcessSteps steps={businessProcess} />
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
                  <span className="w-10 h-10 rounded-full bg-sandstone/50 text-forest-deep font-bold flex items-center justify-center flex-shrink-0">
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
          className="mb-14"
        />
        <div className="grid md:grid-cols-3 gap-8">
          {whoItsFor.map((item, index) => {
            const Icon = taxIcons[item.icon];
            return (
              <motion.div key={item.title} {...fadeUp(index)}>
                <Card variant="default" padding="large" className="h-full">
                  <Icon className={`${ICON} mb-5`} strokeWidth={1.5} aria-hidden="true" />
                  <h3 className="font-sans font-bold text-lg text-forest-deep mb-2">{item.title}</h3>
                  <p className="text-charcoal-light">{item.description}</p>
                </Card>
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
          subtitle="Everything SARS needs from you, prepared and checked by licensed tax practitioners."
          className="mb-14"
        />
        <div className="grid lg:grid-cols-3 gap-8">
          <motion.div {...fadeUp()} className="lg:col-span-2">
            <Card variant="default" padding="large" className="h-full">
              <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-5">
                {individualServices.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" aria-hidden="true" />
                    <span className="text-charcoal">{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </motion.div>
          <motion.div {...fadeUp(1)}>
            <Card variant="filled" padding="large" className="h-full">
              <h3 className="font-display text-2xl text-forest-deep">{whatToSend.title}</h3>
              <p className="mt-2 text-charcoal-light">{whatToSend.intro}</p>
              <ul className="mt-5 space-y-3">
                {whatToSend.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span aria-hidden="true" className="mt-2.5 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                    <span className="text-charcoal">{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </motion.div>
        </div>
      </Container>
    </section>

    {/* How it works */}
    <section id="how-it-works" className="py-20 md:py-28 bg-sand-light">
      <Container>
        <SectionHeading title="How it works" subtitle="Four steps, done mostly online." className="mb-14" />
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

      <CTABanner
        title="Tell us what you need"
        subtitle="A few lines about your business or your tax is enough. We'll come back to you with how we can help."
        ctaText="Get a Quote"
      />
    </PageWrapper>
  );
};

export default TaxServicesPage;
