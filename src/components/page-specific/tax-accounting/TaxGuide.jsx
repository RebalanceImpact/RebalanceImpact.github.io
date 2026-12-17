import { motion } from 'framer-motion';
import { ClipboardCheck, FolderOpen, CalendarCheck } from 'lucide-react';
import { Container, SectionHeading, Card } from '../../ui';
import { Accordion } from '../../shared';

const ICONS = { ClipboardCheck, FolderOpen, CalendarCheck };

/**
 * "Getting your tax right": register, keep records, file and pay (in the New to ESG? card style),
 * then why it matters, key dates and common questions when the guide has them.
 * guide: businessTaxGuide or individualTaxGuide (src/data/taxAccounting.js).
 * anchorClass: scroll margins, for pages with a sticky "On this page" bar.
 */
const TaxGuide = ({ guide, keyDates, anchorClass = '' }) => (
  <>
    <section id="getting-your-tax-right" className={`py-20 md:py-28 bg-sand-light ${anchorClass}`}>
      <Container>
        <SectionHeading
          label="Getting your tax right"
          title={guide.title}
          subtitle={guide.intro}
          className="mb-16"
        />
        <div className="grid md:grid-cols-3 gap-8">
          {guide.pillars.map((pillar, index) => {
            const Icon = ICONS[pillar.icon];
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
              >
                <Card variant="default" padding="large" hover className="h-full">
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-xl bg-forest/10 flex items-center justify-center">
                      <Icon className="w-7 h-7 text-forest" aria-hidden="true" />
                    </div>
                    <span className="font-display text-4xl text-sage/40">0{index + 1}</span>
                  </div>
                  <h3 className="font-display text-2xl text-forest-deep mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-charcoal-light mb-4">{pillar.description}</p>
                  <ul className="space-y-2">
                    {pillar.examples.map((example) => (
                      <li key={example} className="text-sm text-charcoal-light flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                        {example}
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {guide.whyItMatters && (
          <div className="mt-16">
            <h3 className="font-sans font-bold text-xl text-forest-deep text-center mb-8">
              Why it matters
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {guide.whyItMatters.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  className="border-l-4 border-accent bg-white/60 rounded-r-lg p-5"
                >
                  <h4 className="font-sans font-bold text-forest-deep mb-1">{item.title}</h4>
                  <p className="text-sm text-charcoal-light">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </Container>
    </section>

    {keyDates && (
      <section id="key-dates" className={`py-20 md:py-28 bg-cream ${anchorClass}`}>
        <Container>
          <SectionHeading
            label="Key dates"
            title="Your tax year at a glance"
            subtitle="The South African tax year runs from 1 March to the end of February. SARS confirms the exact filing-season dates each year, and we confirm yours with you."
            className="mb-16"
          />
          <ol className="max-w-3xl mx-auto relative border-l-2 border-sage/30 ml-3 md:mx-auto space-y-8">
            {keyDates.map((date, index) => (
              <motion.li
                key={date.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.4 }}
                className="relative pl-8"
              >
                <span className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-accent ring-4 ring-cream" />
                <p className="text-sm font-semibold uppercase tracking-wider text-accent">{date.month}</p>
                <h3 className="font-sans font-bold text-lg text-forest-deep">{date.title}</h3>
                <p className="text-charcoal-light">{date.description}</p>
              </motion.li>
            ))}
          </ol>
        </Container>
      </section>
    )}

    <section id="tax-faqs" className={`py-20 md:py-28 ${keyDates ? 'bg-sand-light' : 'bg-cream'} ${anchorClass}`}>
      <Container size="narrow">
        <SectionHeading
          label="Questions"
          title="Common questions"
          className="mb-12"
        />
        <Accordion items={guide.faqs} />
      </Container>
    </section>
  </>
);

export default TaxGuide;
