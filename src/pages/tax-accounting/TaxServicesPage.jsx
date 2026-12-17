import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUp, CheckCircle } from 'lucide-react';
import { PageWrapper, SEOHead } from '../../components/layout';
import { Container, SectionHeading, Card, Button } from '../../components/ui';
import { HeroSection, CTABanner, Accordion } from '../../components/shared';
import {
  TaxEssentials, PartnerSection, AudienceToggle, MoneyFlow, ProcessSteps, KeyDates,
  taxIcons, ICON_TILE, ICON,
} from '../../components/page-specific/tax-accounting';
import SchemaMarkup, { accountingServiceSchema, generateWebPageSchema, generateBreadcrumbSchema, generateFaqSchema } from '../../components/SchemaMarkup';
import { pageMetadata } from '../../config/siteMetadata';
import { sections } from '../../config/sections';
import {
  SERVICES_PATH, AUDIENCE_PARAM, taxEssentials, partnerApproach, audiences, defaultAudience,
  businessServices, businessProcess, businessFaqs,
  ownYourMoney, whoItsFor, individualServices, individualProcess, individualKeyDates, individualFaqs,
} from '../../data/taxAccounting';

/**
 * Services (/tax-accounting/services/): the essentials every business and freelancer shares,
 * then a toggle between what we do for businesses and for freelancers and individuals.
 * /tax-accounting/services/?for=individuals opens on freelancers and individuals.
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
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { delay: index * 0.12, duration: 0.5 },
});

// At the end of each panel: switch to the other one
const SwitchPrompt = ({ text, action, onClick }) => (
  <div className="mt-16 pt-10 border-t border-forest/10 text-center">
    <p className="text-charcoal-light mb-4">{text}</p>
    <Button variant="outline" onClick={onClick}>
      <ArrowUp className="w-4 h-4" aria-hidden="true" />
      {action}
    </Button>
  </div>
);

// ---------------------------------------------------------------------------
// For businesses

const ServiceBox = ({ service, index }) => {
  const Icon = taxIcons[service.icon];
  return (
    <motion.div {...fadeUp(index % 2)}>
      <Card variant="default" padding="large" hover className="relative h-full overflow-hidden">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-accent via-sandstone to-sage" />
        <div className="flex items-center justify-between mb-6">
          <div className={ICON_TILE}>
            <Icon className={ICON} aria-hidden="true" />
          </div>
          <span className="font-display text-4xl text-sandstone" aria-hidden="true">0{index + 1}</span>
        </div>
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
          label="For businesses"
          title="What we take care of"
          subtitle="Everything your business needs to stay compliant with SARS and CIPC, and the support to grow with confidence."
          className="mb-16"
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
          label="Our process"
          title="How we work with you"
          subtitle="A steady rhythm through the year, so your books are always current and your decisions well informed."
          className="mb-16"
        />
        <ProcessSteps steps={businessProcess} />
      </Container>
    </section>

    <section id="business-faqs" className="py-20 md:py-28 bg-cream">
      <Container size="narrow">
        <SectionHeading label="Questions" title="Common questions from businesses" className="mb-12" />
        <Accordion items={businessFaqs} />
        <SwitchPrompt
          text="Working for yourself instead?"
          action="See Freelancers & Individuals"
          onClick={onSwitch}
        />
      </Container>
    </section>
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
            <SectionHeading
              label={ownYourMoney.label}
              title={ownYourMoney.title}
              subtitle={ownYourMoney.intro}
              align="left"
              className="mb-10"
            />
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

    {/* Who it's for */}
    <section id="who-its-for" className="py-20 md:py-28 bg-sand-light">
      <Container>
        <SectionHeading
          label="Who it's for"
          title="Tax help that fits how you earn"
          subtitle="We work with people whose tax goes beyond a single salary."
          className="mb-16"
        />
        <div className="grid md:grid-cols-3 gap-8">
          {whoItsFor.map((item, index) => {
            const Icon = taxIcons[item.icon];
            return (
              <motion.div key={item.title} {...fadeUp(index)}>
                <Card variant="default" padding="large" hover className="h-full">
                  <div className={`${ICON_TILE} mb-6`}>
                    <Icon className={ICON} aria-hidden="true" />
                  </div>
                  <h3 className="font-sans font-bold text-lg text-forest-deep mb-2">{item.title}</h3>
                  <p className="text-charcoal-light">{item.description}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>

    {/* What we take care of */}
    <section id="individual-services" className="py-20 md:py-28 bg-cream">
      <Container>
        <SectionHeading
          label="For freelancers & individuals"
          title="What we take care of"
          subtitle="Everything SARS needs from you, prepared and checked by licensed tax practitioners."
          className="mb-16"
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
            <Card variant="filled" padding="large" className="h-full flex flex-col justify-center text-center">
              <p className="font-display text-2xl text-forest-deep leading-relaxed mb-4">
                &ldquo;One less thing to worry about.&rdquo;
              </p>
              <p className="text-charcoal-light">
                We keep track of your deadlines, remind you what we need and deal with SARS on your
                behalf, so tax season is simply another month.
              </p>
            </Card>
          </motion.div>
        </div>
      </Container>
    </section>

    {/* How it works */}
    <section id="how-it-works" className="py-20 md:py-28 bg-sand-light">
      <Container>
        <SectionHeading
          label="Our process"
          title="How it works"
          subtitle="Four simple steps, done mostly online."
          className="mb-16"
        />
        <ProcessSteps steps={individualProcess} />
      </Container>
    </section>

    <KeyDates dates={individualKeyDates} />

    <section id="individual-faqs" className="py-20 md:py-28 bg-sand-light">
      <Container size="narrow">
        <SectionHeading label="Questions" title="Common questions from freelancers and individuals" className="mb-12" />
        <Accordion items={individualFaqs} />
        <SwitchPrompt text="Running a business?" action="See services for businesses" onClick={onSwitch} />
      </Container>
    </section>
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

      <HeroSection
        variant="inner"
        title="Accounting and Tax, Built Around You"
        subtitle="For growing businesses, freelancers and individuals: compliance handled by Chartered Accountants and licensed tax practitioners, and a partner to help you decide what's next."
        breadcrumb={[{ label: 'Services' }]}
        ctaText="Get a Quote"
        ctaHref={sections.taxAccounting.contactHref}
      />

      {/* For everyone */}
      <TaxEssentials content={taxEssentials} />
      <PartnerSection content={partnerApproach} />

      {/* The toggle */}
      <section id="choose-your-path" className="py-20 md:py-24 bg-sand-light">
        <Container>
          <SectionHeading
            label="Your path"
            title="Choose what fits you"
            subtitle="Running a business, or working for yourself? See what we take care of, and how we work with you."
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
        title="Ready to build with us?"
        subtitle="Tell us about your business or your tax situation, and we'll suggest the right support."
        ctaText="Get a Quote"
      />
    </PageWrapper>
  );
};

export default TaxServicesPage;
