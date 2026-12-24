import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { isPrerender } from '../../hooks/useLanding';

const EASE = [0.16, 1, 0.3, 1];

/**
 * What goes in, what is automated, and what comes out, joined by a line along which a small
 * square travels. flow: { from, step, to }.
 */
const Flow = ({ flow, moving }) => (
  <div className="relative mt-10">
    <div aria-hidden="true" className="hidden sm:block absolute left-[16.66%] right-[16.66%] top-[1.375rem] h-px bg-forest-deep/15 overflow-hidden">
      {moving && <span className="absolute top-[-3px] left-0 w-[7px] h-[7px] bg-accent animate-[flow-run_2.8s_cubic-bezier(0.65,0,0.35,1)_infinite]" />}
    </div>
    <ol className="relative grid sm:grid-cols-3 gap-6 sm:gap-4">
      {[
        { label: 'In', text: flow.from },
        { label: 'Automated', text: flow.step },
        { label: 'Out', text: flow.to },
      ].map((node, i) => (
        <motion.li
          key={node.label}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE, delay: 0.15 + i * 0.12 }}
          className="flex sm:flex-col sm:items-center gap-4 sm:gap-3 sm:text-center"
        >
          <span
            className={`relative z-10 flex-shrink-0 w-11 h-11 flex items-center justify-center text-xs font-semibold tracking-wide border ${
              i === 1 ? 'bg-forest-deep border-forest-deep text-white' : 'bg-white border-forest-deep/20 text-forest-deep'
            }`}
          >
            {String(i + 1).padStart(2, '0')}
          </span>
          <span>
            <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal-light mb-1">{node.label}</span>
            <span className="block text-charcoal leading-snug">{node.text}</span>
          </span>
        </motion.li>
      ))}
    </ol>
  </div>
);

const Panel = ({ item, index, moving }) => (
  <>
    <span aria-hidden="true" className="absolute top-6 right-8 font-display text-7xl lg:text-8xl leading-none text-byakuroku/50">
      {String(index + 1).padStart(2, '0')}
    </span>
    <h3 className="relative font-display font-normal text-3xl md:text-4xl text-forest-deep leading-tight pr-24 text-balance">
      {item.title}
    </h3>
    <p className="relative mt-4 text-lg text-charcoal-light leading-relaxed max-w-xl">{item.description}</p>
    {item.flow && <Flow flow={item.flow} moving={moving} />}
  </>
);

/**
 * A list of items on the left and the chosen one in full on the right, moving on by itself
 * every few seconds while in view (paused on hover or focus, and off with reduced motion).
 * On narrow screens the chosen item opens under its title instead.
 * items: [{ id, title, description, flow? }].
 */
const FeatureExplorer = ({ items, id = 'explorer', interval = 6000 }) => {
  const reduceMotion = useReducedMotion();
  const ref = useRef(null);
  const tabRefs = useRef([]);
  const inView = useInView(ref, { amount: 0.35 });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [touched, setTouched] = useState(false);
  const playing = inView && !paused && !touched && !reduceMotion;

  // Not while react-snap saves the page, which has to hold the first item
  useEffect(() => {
    if (!playing || isPrerender) return undefined;
    const timer = setTimeout(() => setActive((i) => (i + 1) % items.length), interval);
    return () => clearTimeout(timer);
  }, [playing, active, interval, items.length]);

  const choose = (index, focus = false) => {
    setActive(index);
    setTouched(true); // a visitor's own choice stops the automatic tour
    if (focus) tabRefs.current[index]?.focus();
  };

  const onKeyDown = (e, index) => {
    const last = items.length - 1;
    const next = { ArrowDown: index === last ? 0 : index + 1, ArrowUp: index === 0 ? last : index - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    choose(next, true);
  };

  const item = items[active];

  return (
    <div
      ref={ref}
      className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false); }}
    >
      <div role="tablist" aria-orientation="vertical" aria-label="Tasks" className="lg:col-span-5 border-t border-forest-deep/15">
        {items.map((entry, index) => {
          const isActive = index === active;
          return (
            <div key={entry.id} className="border-b border-forest-deep/15">
              <button
                ref={(el) => { tabRefs.current[index] = el; }}
                type="button"
                role="tab"
                id={`${id}-tab-${entry.id}`}
                aria-selected={isActive}
                aria-controls={`${id}-panel`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => choose(index)}
                onKeyDown={(e) => onKeyDown(e, index)}
                className="group relative w-full flex items-baseline gap-5 py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
              >
                <span className={`font-display text-lg transition-colors duration-300 ${isActive ? 'text-accent' : 'text-sage group-hover:text-forest-deep'}`}>
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className={`font-sans font-semibold text-lg transition-all duration-300 ${isActive ? 'text-forest-deep translate-x-1' : 'text-charcoal-light group-hover:text-forest-deep'}`}>
                  {entry.title}
                </span>
                {/* Time left before the tour moves on */}
                {isActive && (
                  <span aria-hidden="true" className="absolute left-0 right-0 -bottom-px h-px">
                    <motion.span
                      key={`${active}-${playing}`}
                      className="absolute inset-0 origin-left bg-accent"
                      initial={{ scaleX: playing ? 0 : 1 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: playing ? interval / 1000 : 0.4, ease: playing ? 'linear' : EASE }}
                    />
                  </span>
                )}
              </button>

              {/* Narrow screens: the chosen item opens in place */}
              <AnimatePresence initial={false}>
                {isActive && (
                  <motion.div
                    key={entry.id}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="lg:hidden overflow-hidden"
                  >
                    <div className="relative pb-8 pt-2">
                      <p className="text-charcoal-light leading-relaxed">{entry.description}</p>
                      {entry.flow && <Flow flow={entry.flow} moving={!reduceMotion} />}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Wide screens: the chosen item in full */}
      <div
        role="tabpanel"
        id={`${id}-panel`}
        aria-labelledby={`${id}-tab-${item.id}`}
        className="hidden lg:block lg:col-span-7"
      >
        <div className="relative overflow-hidden bg-white border border-forest-deep/10 rounded-md p-10 xl:p-12 min-h-[25rem]">
          <AnimatePresence mode="wait">
            <motion.div
              key={item.id}
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <Panel item={item} index={active} moving={!reduceMotion} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default FeatureExplorer;
