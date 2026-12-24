import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Container, SectionHeading } from '../../ui';

/**
 * Key dates in the South African tax year (1 March to the end of February) on a ruler of the
 * twelve months, with today marked. Each date has a numbered marker on the ruler and a note
 * below; pointing at either lights up the other. On phones, a plain list.
 * dates: individualKeyDates in src/data/taxAccounting.js (CHECK EACH YEAR).
 * tone: the section's paper, 'cream' or 'sand' (the markers are filled with it, to sit on the ruler).
 */
const MONTHS = ['March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December', 'January', 'February'];

// Where on the ruler a date falls, from 0 (1 March) to 12 (end of February)
const position = (month) => {
  const index = MONTHS.findIndex((name) => month.includes(name));
  if (index < 0) return null;
  return index + (/end of/i.test(month) ? 0.92 : 0.5);
};

// Today, on the same scale (worked out in the browser, after the prerendered page has loaded)
const todayPosition = (date) => {
  const index = (date.getMonth() + 10) % 12; // March is 0
  const days = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  return index + (date.getDate() - 1) / days;
};

const KeyDates = ({ dates, tone = 'cream' }) => {
  const paper = tone === 'sand' ? 'bg-sand-light' : 'bg-cream';
  const [active, setActive] = useState(null);
  const [today, setToday] = useState(null);

  useEffect(() => {
    // Not while react-snap saves the page: the saved HTML has to match the browser's first
    // render, which has no marker yet, or React throws a hydration error
    if (navigator.userAgent === 'ReactSnap') return;
    setToday(todayPosition(new Date()));
  }, []);

  return (
    <section id="key-dates" className={`py-24 md:py-32 ${paper}`}>
      <Container>
        <SectionHeading
          title="Your tax year at a glance"
          subtitle="The South African tax year runs from 1 March to the end of February. SARS confirms the exact filing-season dates each year, and we confirm yours with you."
          layout="split"
          className="mb-16 md:mb-20"
        />

        {/* The ruler (tablets and up) */}
        <div className="hidden md:block relative mb-14" aria-hidden="true">
          <div className="relative h-24">
            {/* Month ticks and names */}
            <div className="absolute inset-x-0 bottom-6 h-px bg-forest-deep/25" />
            {MONTHS.map((month, i) => (
              <div key={month} className="absolute bottom-0 h-full" style={{ left: `${(i / 12) * 100}%`, width: `${100 / 12}%` }}>
                <span className="absolute left-0 bottom-6 w-px h-2.5 bg-forest-deep/25" />
                <span className="absolute left-0 bottom-0 text-xs text-charcoal-light">{month.slice(0, 3)}</span>
              </div>
            ))}
            <span className="absolute right-0 bottom-6 w-px h-2.5 bg-forest-deep/25" />

            {/* Today */}
            {today !== null && (
              <div className="absolute bottom-6 top-0" style={{ left: `${(today / 12) * 100}%` }}>
                <span className="absolute bottom-0 top-3 w-px bg-ochre" />
                <span className="absolute top-0 -translate-x-1/2 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ochre">Today</span>
              </div>
            )}

            {/* The dates */}
            {dates.map((date, i) => {
              const at = position(date.month);
              if (at === null) return null;
              const on = active === i;
              return (
                <motion.span
                  key={date.title}
                  onMouseEnter={() => setActive(i)}
                  onMouseLeave={() => setActive(null)}
                  initial={{ opacity: 0, y: -6 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
                  className={`absolute bottom-[1.1rem] -translate-x-1/2 w-6 h-6 flex items-center justify-center text-[0.7rem] font-semibold border transition-colors duration-300 ${
                    on ? 'bg-accent border-accent text-white' : `${paper} border-accent text-accent`
                  }`}
                  style={{ left: `${(at / 12) * 100}%` }}
                >
                  {i + 1}
                </motion.span>
              );
            })}
          </div>
        </div>

        {/* The notes */}
        <ol className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-10 border-t md:border-t-0 border-forest-deep/15">
          {dates.map((date, i) => {
            const on = active === i;
            return (
              <motion.li
                key={date.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                className="relative grid grid-cols-[2.25rem_1fr] gap-x-3 py-6 border-b md:border-b-0 md:border-t border-forest-deep/15"
              >
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -top-px h-px origin-left bg-accent transition-transform duration-500 hidden md:block ${on ? 'scale-x-100' : 'scale-x-0'}`}
                />
                <span
                  aria-hidden="true"
                  className={`mt-1 w-6 h-6 flex items-center justify-center text-[0.7rem] font-semibold border border-accent transition-colors duration-300 ${
                    on ? 'bg-accent text-white' : 'text-accent'
                  }`}
                >
                  {i + 1}
                </span>
                <div>
                  <p className="font-display text-xl text-forest-deep">{date.month}</p>
                  <h3 className="mt-1 font-sans font-bold text-forest-deep">{date.title}</h3>
                  <p className="mt-1 text-charcoal-light leading-relaxed">{date.description}</p>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
};

export default KeyDates;
