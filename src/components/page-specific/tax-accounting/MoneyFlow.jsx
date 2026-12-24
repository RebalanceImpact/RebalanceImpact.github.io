import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { taxIcons } from './icons';

/**
 * Where a freelancer's money goes: client payments into a business account, split into tax,
 * work costs and pay, and what you pay yourself into your personal account.
 * flow: ownYourMoney.flow in src/data/taxAccounting.js.
 */
const Arrow = () => (
  <div className="flex justify-center py-3" aria-hidden="true">
    <ArrowDown className="w-6 h-6 text-accent" />
  </div>
);

const MoneyFlow = ({ flow }) => (
  <motion.figure
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="rounded-md bg-white border border-forest-deep/10 shadow-lg p-6 md:p-8"
  >
    <figcaption className="flex items-center justify-center gap-2.5 text-sm font-semibold text-accent mb-6">
      <span aria-hidden="true" className="w-2 h-2 bg-accent" />
      How your money flows
    </figcaption>

    <div className="rounded-md bg-forest-deep text-center px-5 py-4">
      <p className="font-display text-xl md:text-2xl text-white">{flow.source.title}</p>
      <p className="text-sm text-sand-light/80">{flow.source.text}</p>
    </div>

    <Arrow />

    <div className="grid grid-cols-3 gap-2 sm:gap-3">
      {flow.splits.map((split) => {
        const Icon = taxIcons[split.icon];
        return (
          <div
            key={split.title}
            className="rounded-md bg-sand-light border border-sandstone px-2 py-4 sm:p-4 text-center"
          >
            <Icon className="w-6 h-6 text-forest mx-auto mb-2" aria-hidden="true" />
            <p className="font-semibold text-sm sm:text-base text-forest-deep leading-snug">{split.title}</p>
            <p className="mt-1 text-xs text-charcoal-light">{split.text}</p>
          </div>
        );
      })}
    </div>

    {/* From "Pay yourself", the last box, to your personal account */}
    <div className="grid grid-cols-3 gap-2 sm:gap-3" aria-hidden="true">
      <div className="col-start-3">
        <Arrow />
      </div>
    </div>

    <div className="rounded-md border border-accent bg-accent/5 text-center px-5 py-4">
      <p className="font-display text-xl md:text-2xl text-forest-deep">{flow.result.title}</p>
      <p className="text-sm text-charcoal-light">{flow.result.text}</p>
    </div>
  </motion.figure>
);

export default MoneyFlow;
