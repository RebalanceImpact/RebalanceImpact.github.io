import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Card from '../ui/Card';

/**
 * FAQ list: one answer open at a time. items: [{ question, answer }].
 * Used by New to ESG? and the "Getting your tax right" sections.
 */
const Accordion = ({ items }) => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="space-y-4">
      {items.map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1, duration: 0.4 }}
        >
          <Card variant="default" padding="none" className="overflow-hidden">
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-sand-light/50 transition-colors"
            >
              <span className="font-sans font-semibold text-forest-deep">
                {item.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-charcoal-light transition-transform ${
                  openIndex === index ? 'rotate-180' : ''
                }`}
              />
            </button>
            <motion.div
              initial={false}
              animate={{
                height: openIndex === index ? 'auto' : 0,
                opacity: openIndex === index ? 1 : 0,
              }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="px-6 pb-4 text-charcoal-light leading-relaxed">
                {item.answer}
              </div>
            </motion.div>
          </Card>
        </motion.div>
      ))}
    </div>
  );
};

export default Accordion;
