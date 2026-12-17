import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Sparkles } from 'lucide-react';
import { PageWrapper, SEOHead } from '../components/layout';
import { Container } from '../components/ui';
import SchemaMarkup, { organizationSchema, websiteSchema, generateWebPageSchema } from '../components/SchemaMarkup';
import { pageMetadata } from '../config/siteMetadata';
import { sections } from '../config/sections';

/**
 * The front door (/): a choice between the two sections, shown on every visit.
 * The header shows only the logo here. Old links to /#contact-and-quote, where the contact
 * form used to be, are forwarded to the Sustainability contact form by a script in index.html.
 */
const pageSchema = generateWebPageSchema({
  name: pageMetadata.choice.title,
  description: pageMetadata.choice.description,
  url: 'https://www.rebalanceimpact.com/',
});

const panels = [
  {
    id: 'sustainability',
    label: 'Sustainability',
    heading: 'Reporting, data and strategy for a sustainable business.',
    points: ['Annual & impact reporting', 'Climate risk & ESG strategy', 'Data & dashboards'],
    cta: 'Explore Sustainability',
    news: { label: 'New: RebalanceReporting', href: '/rebalance-reporting/' },
    theme: {
      panel: 'bg-forest-deep text-white',
      overlay: 'bg-gradient-to-br from-forest-deep via-forest to-forest-light opacity-90',
      label: 'text-sandstone',
      text: 'text-sand-light/90',
      check: 'text-accent',
      button: 'bg-accent text-white group-hover:bg-accent-hover',
      news: 'text-sand-light hover:text-white',
    },
  },
  {
    id: 'taxAccounting',
    label: 'Tax & Accounting',
    heading: 'Accounting and tax for small businesses, freelancers and individuals.',
    points: ['Bookkeeping & financial statements', 'Business & personal tax', 'Payroll & company secretarial'],
    cta: 'Explore Tax & Accounting',
    theme: {
      panel: 'bg-sandstone text-forest-deep',
      overlay: 'bg-gradient-to-br from-sand-light via-sandstone/60 to-sandstone opacity-90',
      label: 'text-accent-hover',
      text: 'text-charcoal',
      check: 'text-forest',
      button: 'bg-forest-deep text-white group-hover:bg-forest',
      news: '',
    },
  },
];

const ChoicePage = () => {
  return (
    <PageWrapper>
      <SEOHead
        title={pageMetadata.choice.title}
        description={pageMetadata.choice.description}
        canonicalPath="/"
      />
      <SchemaMarkup schemas={[organizationSchema, websiteSchema, pageSchema]} />

      <section className="min-h-screen flex flex-col bg-cream pt-[72px] md:pt-[80px]">
        <Container className="py-10 md:py-14 text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xs md:text-sm font-semibold uppercase tracking-wider text-accent"
          >
            Chartered Accountants &amp; Environmental Scientists
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="mt-3 font-display text-4xl md:text-5xl lg:text-6xl text-forest-deep"
          >
            How can we help you?
          </motion.h1>
        </Container>

        <div className="flex-1 flex flex-col lg:flex-row">
          {panels.map((panel, index) => {
            const { theme } = panel;
            const home = sections[panel.id].home;
            return (
              <motion.div
                key={panel.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.15, duration: 0.6 }}
                className={`
                  group relative overflow-hidden flex
                  lg:flex-1 lg:hover:grow-[1.25] transition-[flex-grow] duration-500 ease-out
                  min-h-[26rem] lg:min-h-[32rem]
                  ${theme.panel}
                `}
              >
                <div className={`absolute inset-0 ${theme.overlay}`} />
                {panel.id === 'sustainability' && <div className="absolute inset-0 noise-overlay" />}
                {/* Decorative arcs, as on the RebalanceReporting page */}
                <div aria-hidden="true" className="absolute -right-32 -bottom-48 w-[30rem] h-[30rem] rounded-full border border-current opacity-10" />
                <div aria-hidden="true" className="absolute -right-4 -bottom-72 w-[26rem] h-[26rem] rounded-full border border-current opacity-10" />

                {/* The whole panel opens the section; the visible button is the same link for keyboards and screen readers */}
                <Link to={home} tabIndex={-1} aria-hidden="true" className="absolute inset-0 z-10" />

                <div className="relative z-20 pointer-events-none w-full flex items-center px-6 sm:px-10 lg:px-14 xl:px-20 py-14">
                  <div className="max-w-lg">
                    <p className={`text-sm font-semibold uppercase tracking-wider ${theme.label}`}>
                      {panel.label}
                    </p>
                    <h2 className="mt-3 font-display text-3xl md:text-4xl leading-tight text-balance">
                      {panel.heading}
                    </h2>
                    <ul className="mt-6 space-y-3">
                      {panel.points.map((point) => (
                        <li key={point} className={`flex items-center gap-3 ${theme.text}`}>
                          <CheckCircle className={`w-5 h-5 flex-shrink-0 ${theme.check}`} aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                    {panel.news && (
                      <Link
                        to={panel.news.href}
                        className={`pointer-events-auto mt-6 inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline ${theme.news}`}
                      >
                        <Sparkles className="w-4 h-4" aria-hidden="true" />
                        {panel.news.label}
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    )}
                    <div className="mt-8">
                      <Link
                        to={home}
                        className={`
                          pointer-events-auto inline-flex items-center gap-2 px-7 py-3.5 rounded-lg
                          font-sans font-semibold transition-all duration-300
                          ${theme.button}
                        `}
                      >
                        {panel.cta}
                        <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </PageWrapper>
  );
};

export default ChoicePage;
