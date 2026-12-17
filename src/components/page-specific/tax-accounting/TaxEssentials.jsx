import { motion } from 'framer-motion';
import { Container, SectionHeading, Card } from '../../ui';
import { taxIcons, ICON_TILE, ICON } from './icons';

/**
 * "Getting your tax right": the essentials every business and freelancer shares, then why
 * they matter. content: taxEssentials in src/data/taxAccounting.js.
 */
const TaxEssentials = ({ content }) => (
  <section id="getting-your-tax-right" className="py-20 md:py-28 bg-cream">
    <Container>
      <SectionHeading
        label={content.label}
        title={content.title}
        subtitle={content.intro}
        className="mb-16"
      />

      <div className="grid md:grid-cols-2 gap-8">
        {content.items.map((item, index) => {
          const Icon = taxIcons[item.icon];
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (index % 2) * 0.12, duration: 0.5 }}
            >
              <Card variant="default" padding="large" hover className="h-full">
                <div className="flex flex-col sm:flex-row sm:items-start gap-5">
                  <div className={ICON_TILE}>
                    <Icon className={ICON} aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-2xl text-forest-deep">{item.title}</h3>
                      <span className="font-display text-3xl text-sandstone" aria-hidden="true">
                        0{index + 1}
                      </span>
                    </div>
                    <p className="mt-2 text-charcoal-light leading-relaxed">{item.description}</p>
                    <ul className="mt-4 space-y-2">
                      {item.examples.map((example) => (
                        <li key={example} className="text-sm text-charcoal-light flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                          {example}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-16">
        <h3 className="font-sans font-bold text-xl text-forest-deep text-center mb-8">
          Why it matters
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {content.whyItMatters.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className="border-l-4 border-accent bg-white rounded-r-lg p-5 shadow-sm"
            >
              <h4 className="font-sans font-bold text-forest-deep mb-1">{item.title}</h4>
              <p className="text-sm text-charcoal-light">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Container>
  </section>
);

export default TaxEssentials;
