import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

/**
 * FAQ list: one answer open at a time. items: [{ question, answer }].
 * Plain rows between thin rules. Used by New to ESG? and the Tax & Accounting Services page.
 * id: a prefix for the question and answer ids, different for each list on a page.
 */
const Accordion = ({ items, id = 'faq' }) => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="border-t border-forest/15">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={item.question} className="border-b border-forest/15">
            <button
              type="button"
              id={`${id}-q${index}`}
              aria-expanded={isOpen}
              aria-controls={`${id}-a${index}`}
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="group w-full py-5 flex items-start justify-between gap-6 text-left"
            >
              <span className="font-sans font-semibold text-lg text-forest-deep group-hover:text-accent transition-colors">
                {item.question}
              </span>
              <ChevronDown
                aria-hidden="true"
                className={`w-5 h-5 mt-1 flex-shrink-0 text-accent transition-transform ${isOpen ? 'rotate-180' : ''}`}
              />
            </button>
            <motion.div
              id={`${id}-a${index}`}
              role="region"
              aria-labelledby={`${id}-q${index}`}
              initial={false}
              animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <p className="pb-6 pr-10 text-charcoal-light leading-relaxed">{item.answer}</p>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
};

export default Accordion;
