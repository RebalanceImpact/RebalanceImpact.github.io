import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PageWrapper, SEOHead } from '../components/layout';
import { Container, LogoLine } from '../components/ui';
import { contactInfo } from '../config/navigation';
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
      panel: 'bg-forest-deep text-white noise-overlay',
      overlay: 'bg-[radial-gradient(110%_90%_at_0%_100%,rgb(64_122_82/0.5),transparent_60%)]',
      // The logo's leaf for Sustainability and its R for Tax & Accounting, drawn in at the corner
      mark: { shape: 'leaf', className: 'text-white/20 w-[30rem] right-2 -bottom-12 lg:w-[34rem] lg:right-0 lg:-bottom-16' },
      lead: 'text-sand-light/90',
      text: 'text-sand-light/90',
      rule: 'border-white/15',
      dash: 'bg-accent-soft',
      button: 'bg-accent text-white group-hover:bg-accent-hover',
      news: 'text-sand-light hover:text-white',
      square: 'bg-accent-soft',
    },
  },
  {
    id: 'taxAccounting',
    label: 'Tax & Accounting',
    heading: 'Tax, accounting and CFO support for growing businesses, freelancers and individuals.',
    points: ['Tax & compliance', 'Structuring & advisory', 'Accounting & fractional CFO'],
    cta: 'Explore Tax & Accounting',
    theme: {
      panel: 'bg-sandstone text-forest-deep',
      overlay: 'bg-[radial-gradient(110%_90%_at_100%_0%,rgb(244_235_223/0.7),transparent_60%)]',
      mark: { shape: 'r', className: 'text-forest-deep/20 w-[24rem] -right-16 -bottom-24 lg:w-[28rem]' },
      lead: 'text-forest-deep',
      text: 'text-charcoal',
      rule: 'border-forest-deep/15',
      dash: 'bg-accent',
      button: 'bg-forest-deep text-white group-hover:bg-forest',
      news: '',
      square: 'bg-accent',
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
        <Container className="py-10 md:py-14 flex flex-col md:flex-row md:items-end md:justify-between gap-4 md:gap-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-display text-4xl md:text-5xl lg:text-6xl text-forest-deep leading-none md:whitespace-nowrap"
          >
            How can we help you?
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="flex items-start gap-3 max-w-xs text-charcoal-light"
          >
            <span aria-hidden="true" className="w-2 h-2 mt-2 bg-accent flex-shrink-0" />
            Chartered Accountants and Environmental Scientists in {contactInfo.location}
          </motion.p>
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
                {/* The drawn mark, as on the heroes; it grows slowly while the panel is pointed at */}
                <LogoLine shape={theme.mark.shape} className={`${theme.mark.className} origin-bottom-right transition-transform duration-[2s] ease-out group-hover:scale-110`} />

                {/* The whole panel opens the section; the visible button is the same link for keyboards and screen readers */}
                <Link to={home} tabIndex={-1} aria-hidden="true" className="absolute inset-0 z-10" />

                <div className="relative z-20 pointer-events-none w-full flex items-center px-6 sm:px-10 lg:px-14 xl:px-20 py-14">
                  <div className="max-w-lg">
                    <h2 className="font-display text-5xl md:text-6xl leading-none">
                      {panel.label}
                    </h2>
                    <p className={`mt-5 text-xl leading-snug text-balance ${theme.lead}`}>
                      {panel.heading}
                    </p>
                    <ul className={`mt-8 border-t ${theme.rule}`}>
                      {panel.points.map((point) => (
                        <li key={point} className={`flex items-baseline gap-4 py-3 border-b ${theme.rule} ${theme.text}`}>
                          <span aria-hidden="true" className={`w-3 h-px flex-shrink-0 translate-y-[-0.3em] ${theme.dash}`} />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                    {panel.news && (
                      <Link
                        to={panel.news.href}
                        className={`pointer-events-auto mt-6 inline-flex items-center gap-2.5 text-sm font-semibold underline-offset-4 hover:underline ${theme.news}`}
                      >
                        <span aria-hidden="true" className={`w-2 h-2 ${theme.square}`} />
                        {panel.news.label}
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    )}
                    <div className="mt-8">
                      <Link
                        to={home}
                        className={`
                          pointer-events-auto inline-flex items-center gap-2 px-7 py-3.5 rounded-sm
                          font-sans font-semibold transition-colors duration-300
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
