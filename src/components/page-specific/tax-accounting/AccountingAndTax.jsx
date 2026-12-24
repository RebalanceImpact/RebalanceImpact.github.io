import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { Container } from '../../ui';
import { JumpLinks } from '../../shared';

/**
 * The opening of the Services page (it has no banner, so the page's h1 is here): accounting and
 * tax side by side. Each row pairs an accounting habit with the tax result it makes possible.
 * Beside the heading, `links` lead on to the page for businesses and the one for freelancers.
 * content: accountingAndTax in src/data/taxAccounting.js.
 */
const SIDES = {
  accounting: { border: 'border-forest-deep', edge: 'border-l-forest-deep' },
  tax: { border: 'border-accent', edge: 'border-l-accent' },
};

const ColumnHead = ({ side, kind }) => (
  <div className={`pb-4 border-b-2 ${SIDES[kind].border}`}>
    <h2 className="font-display text-2xl md:text-3xl text-forest-deep">{side.name}</h2>
    <p className="mt-1 text-sm md:text-base text-charcoal-light">{side.tagline}</p>
  </div>
);

// The link from an accounting habit to its tax result: a line that draws itself across
const Connector = () => (
  <span aria-hidden="true" className="flex items-center justify-center text-accent">
    <svg viewBox="0 0 48 12" className="hidden md:block w-12 h-3 overflow-visible">
      <motion.path
        d="M3 6 H44"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 1 }}
        transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1], delay: 0.2 }}
      />
      <motion.path
        d="M39 1.5 L44.5 6 L39 10.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 1 }}
        transition={{ duration: 0.3, delay: 0.8 }}
      />
    </svg>
    <ArrowDown className="md:hidden w-5 h-5" />
  </span>
);

const Item = ({ item, kind, name }) => (
  <div className={`h-full rounded-md bg-white border border-forest-deep/10 border-l-2 ${SIDES[kind].edge} p-5 md:p-6 transition-shadow duration-300 hover:shadow-lg`}>
    {/* On phones the column heads are far away, so each box says which side it is on */}
    <span className="md:hidden block mb-1 text-xs font-semibold uppercase tracking-wider text-charcoal-light">{name}</span>
    <h3 className="font-sans font-semibold text-forest-deep">{item.title}</h3>
    <p className="mt-1 text-sm md:text-[0.95rem] text-charcoal-light leading-relaxed">{item.text}</p>
  </div>
);

const AccountingAndTax = ({ content, links = [] }) => (
  <section
    id="accounting-and-tax"
    className="bg-cream pt-[calc(var(--header-h)+3rem)] md:pt-[calc(var(--header-h)+4.5rem)] pb-20 md:pb-28"
  >
    <Container>
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 mb-12 md:mb-16">
        <div className="lg:col-span-7">
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-display text-4xl md:text-5xl lg:text-6xl text-forest-deep leading-[1.1]"
          >
            {content.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-6 text-lg text-charcoal-light leading-relaxed"
          >
            {content.intro}
          </motion.p>
        </div>
        {links.length > 0 && <JumpLinks items={links} fill label="Services for" className="lg:col-span-5" />}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-[1fr_3rem_1fr] gap-4 mb-4">
        <ColumnHead side={content.accounting} kind="accounting" />
        <span aria-hidden="true" className="hidden md:block" />
        <ColumnHead side={content.tax} kind="tax" />
      </div>

      <ol className="space-y-6 md:space-y-4">
        {content.rows.map((row, index) => (
          <motion.li
            key={row.accounting.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="grid md:grid-cols-[1fr_3rem_1fr] gap-2 md:gap-4"
          >
            <Item item={row.accounting} kind="accounting" name={content.accounting.name} />
            <Connector />
            <Item item={row.tax} kind="tax" name={content.tax.name} />
          </motion.li>
        ))}
      </ol>

      <p className="mt-8 md:mt-10 max-w-3xl text-charcoal leading-relaxed">
        <strong className="font-semibold text-forest-deep">{content.reverse.lead}</strong>{' '}
        {content.reverse.text}
      </p>
    </Container>
  </section>
);

export default AccountingAndTax;
