import { motion } from 'framer-motion';
import { PageWrapper, SEOHead } from '../../components/layout';
import { Container, SectionHeading, InkRule } from '../../components/ui';
import { JumpLinks } from '../../components/shared';
import {
  TaxPageOpener, MoneyFlow, ProcessSteps, KeyDates, FaqSection, OtherPagePrompt, taxIcons, ICON,
} from '../../components/page-specific/tax-accounting';
import SchemaMarkup, { generateWebPageSchema, generateBreadcrumbSchema, generateFaqSchema } from '../../components/SchemaMarkup';
import { pageMetadata } from '../../config/siteMetadata';
import { useLanding } from '../../hooks/useLanding';
import {
  FREELANCERS_PATH, BUSINESS_PATH, freelancersPage,
  ownYourMoney, whoItsFor, individualServices, whatToSend, individualProcess, individualKeyDates, individualFaqs,
} from '../../data/taxAccounting';

/**
 * For freelancers and individuals (/tax-accounting/freelancers/). No banner: the page opens on
 * what we do for people who work for themselves or earn more than a salary, with links to the
 * main parts of the page, then owning your money, who we work with, the services and what to
 * send, how it works, the tax year's key dates and questions.
 */
const SITE = 'https://www.rebalanceimpact.com';
const PAGE_URL = `${SITE}${FREELANCERS_PATH}`;

const pageSchema = generateWebPageSchema({
  name: pageMetadata.taxFreelancers.title,
  description: pageMetadata.taxFreelancers.description,
  url: PAGE_URL,
  breadcrumb: generateBreadcrumbSchema([
    { name: 'Home', url: `${SITE}/` },
    { name: 'Tax & Accounting', url: `${SITE}/tax-accounting/` },
    { name: 'For Freelancers', url: PAGE_URL },
  ]),
});

const faqSchema = generateFaqSchema(individualFaqs);

const fadeUp = (index = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { delay: index * 0.08, duration: 0.45 },
});

// "Your work, your money" starts on the first screen of wider devices, so on the landing page it is in
// view from the start (see useLanding)
const YourMoney = () => {
  const landing = useLanding();

  return (
    <section id="your-money" className="py-20 md:py-28 bg-sand-light">
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <SectionHeading opening title={ownYourMoney.title} subtitle={ownYourMoney.intro} align="left" className="mb-10" />
            <ol className="space-y-6">
              {ownYourMoney.points.map((point, index) => (
                <motion.li key={point.title} {...fadeUp(index * 0.5)} {...(landing && { initial: false })} className="flex gap-4">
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
  );
};

const TaxFreelancersPage = () => (
  <PageWrapper>
    <SEOHead
      title={pageMetadata.taxFreelancers.title}
      description={pageMetadata.taxFreelancers.description}
      canonicalPath={FREELANCERS_PATH}
    />
    <SchemaMarkup schemas={[pageSchema, faqSchema]} />

    <TaxPageOpener id="freelancers-and-individuals" title={freelancersPage.title} intro={freelancersPage.intro}>
      <JumpLinks items={freelancersPage.jumps} layout="row" label="On this page" />
    </TaxPageOpener>

    <YourMoney />

    {/* Who we work with */}
    <section id="who-its-for" className="py-20 md:py-28 bg-cream">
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
    <section id="individual-services" className="py-20 md:py-28 bg-sand-light">
      <Container>
        <SectionHeading
          title="What we do for you"
          subtitle="Everything SARS needs from you, prepared, checked and submitted with your approval, and help with the decisions that come with working for yourself."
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
          <motion.div {...fadeUp(1)} className="lg:col-span-5 relative bg-cream rounded-md p-8 lg:p-10 border-t-2 border-accent">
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
    <section id="how-it-works" className="py-20 md:py-28 bg-cream">
      <Container>
        <SectionHeading title="How it works" subtitle="Four steps, done mostly online." layout="split" className="mb-16 md:mb-20" />
        <ProcessSteps steps={individualProcess} />
      </Container>
    </section>

    <KeyDates dates={individualKeyDates} tone="sand" />

    <FaqSection id="individual-faqs" title="Questions from freelancers and individuals" items={individualFaqs} className="bg-cream">
      <OtherPagePrompt text="Running a business?" linkText="Services for businesses" href={BUSINESS_PATH} />
    </FaqSection>
  </PageWrapper>
);

export default TaxFreelancersPage;
