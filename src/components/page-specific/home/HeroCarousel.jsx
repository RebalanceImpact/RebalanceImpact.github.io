import { Fragment, useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Container, Button, LogoLine, Rise } from '../../ui';
import { useSection } from '../../../hooks/useSection';
import { useLanding, isPrerender } from '../../../hooks/useLanding';

const SLIDE_MS = 6500;
const EASE = [0.16, 1, 0.3, 1];
const TITLE = 'font-display text-4xl md:text-6xl xl:text-7xl text-white leading-[1.05] max-w-4xl text-balance';
const WORD = 'inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]';
const LINE = 'mt-8 flex gap-5 max-w-2xl';
const LINE_TEXT = 'text-lg md:text-xl text-sand-light/90 leading-relaxed';
const COPY = 'before:content-[attr(data-text)]';

/**
 * One slide: a title whose words rise into place one after another, each from behind its own mask,
 * then a line of text and a button. The slide the visitor lands on comes with the page, so its words
 * rise with CSS from the first paint and its text and button are in view all along (see useLanding).
 */
const Slide = ({ slide, reduceMotion }) => {
  const landing = useLanding();

  return (
    <>
      <h1 aria-label={slide.title} className={TITLE}>
        {slide.title.split(' ').map((word, i) => (
          <Fragment key={`${word}-${i}`}>
            <span aria-hidden="true" className={WORD}>
              <motion.span
                className={`inline-block ${landing ? 'rise-in' : ''}`}
                style={landing ? { '--rise-y': '110%', animationDuration: '0.8s', animationDelay: `${i * 0.06}s` } : undefined}
                initial={landing || reduceMotion ? false : { y: '110%' }}
                animate={{ y: '0%' }}
                exit={reduceMotion ? undefined : { y: '-110%', transition: { duration: 0.35, ease: [0.65, 0, 0.35, 1] } }}
                transition={{ delay: 0.15 + i * 0.06, duration: 0.8, ease: EASE }}
              >
                {word}
              </motion.span>
            </span>{' '}
          </Fragment>
        ))}
      </h1>
      <Rise delay={landing ? 0.1 : 0.55} duration={0.7} exit={{ opacity: 0, transition: { duration: 0.25 } }} className={LINE}>
        <span aria-hidden="true" className="mt-3.5 w-8 h-px bg-accent-soft flex-shrink-0" />
        <p className={LINE_TEXT}>{slide.subtitle}</p>
      </Rise>
      <Rise delay={landing ? 0.2 : 0.7} duration={0.7} exit={{ opacity: 0, transition: { duration: 0.2 } }} className="mt-10">
        <Button href={slide.ctaHref} variant="primary" size="large" icon={ArrowRight}>
          {slide.ctaText}
        </Button>
      </Rise>
    </>
  );
};

/** The space a slide takes up, with nothing to see. Its words are attributes, so the page's text isn't repeated. */
const SlideSpace = ({ slide }) => (
  <div aria-hidden="true" className="invisible col-start-1 row-start-1">
    <p className={TITLE}>
      {slide.title.split(' ').map((word, i) => (
        <Fragment key={`${word}-${i}`}><span data-text={word} className={`${WORD} ${COPY}`} />{' '}</Fragment>
      ))}
    </p>
    <div className={LINE}>
      <span className="w-8 flex-shrink-0" />
      <p data-text={slide.subtitle} className={`${LINE_TEXT} ${COPY}`} />
    </div>
    <div className="mt-10">
      <Button tabIndex={-1} size="large" icon={ArrowRight}><span data-text={slide.ctaText} className={COPY} /></Button>
    </div>
  </div>
);

/**
 * Full-width hero carousel for the section home pages.
 * slides: [{ title, subtitle, ctaText, ctaHref }]. Numbered tabs along the bottom fill as each
 * slide plays; hovering or focusing the hero pauses it, and with reduced motion it stays still.
 * The hero is always as tall as its tallest slide, so the page below stays put as they change.
 */
const HeroCarousel = ({ slides }) => {
  const reduceMotion = useReducedMotion();
  const section = useSection();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const playing = !isPaused && !reduceMotion;

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // Auto-advance; restarts whenever the slide changes, so a click gives the new slide its full time.
  // Not while react-snap saves the page, which has to hold the first slide.
  useEffect(() => {
    if (!playing || isPrerender) return undefined;
    const timer = setTimeout(nextSlide, SLIDE_MS);
    return () => clearTimeout(timer);
  }, [playing, nextSlide, currentSlide]);

  const slide = slides[currentSlide];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Highlights"
      className="relative min-h-[80vh] md:min-h-[86vh] bg-forest-deep overflow-hidden noise-overlay"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setIsPaused(false); }}
    >
      {/* Light pooling from the lower left, and the logo's leaf drawn in (on Tax & Accounting, its book opening) */}
      <div className="absolute inset-0 bg-[radial-gradient(110%_80%_at_0%_100%,rgb(64_122_82/0.5),transparent_62%)]" />
      <LogoLine className={section?.id === 'taxAccounting'
        ? 'text-white/15 w-[28rem] -right-28 bottom-28 md:w-[32rem] md:-right-16 md:bottom-auto md:top-[44%] xl:w-[48rem] xl:right-8 xl:top-[34%]'
        : 'text-white/15 w-[28rem] -right-44 bottom-24 md:w-[60rem] md:-right-40 md:bottom-auto md:top-[18%]'} />

      <div className="relative z-10 min-h-[80vh] md:min-h-[86vh] flex flex-col">
        <div className="flex-1 flex items-center pt-[var(--header-h)]">
          <Container className="w-full py-16">
            <div className="grid grid-cols-1">
              {slides.map((s) => <SlideSpace key={s.title} slide={s} />)}
              <div className="col-start-1 row-start-1 self-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide}
                    initial={{ opacity: 1 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 1, transition: { duration: 0.45 } }}
                  >
                    <Slide slide={slide} reduceMotion={reduceMotion} />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </Container>
        </div>

        {/* Numbered tabs, each filling while its slide plays, and previous / next */}
        <Container className="w-full pb-8 md:pb-10">
          <div className="flex items-end justify-between gap-6">
            <div className="flex gap-3 sm:gap-5 flex-1 max-w-xl">
              {slides.map((s, index) => {
                const active = index === currentSlide;
                return (
                  <button
                    key={s.title}
                    type="button"
                    onClick={() => setCurrentSlide(index)}
                    aria-label={`Slide ${index + 1} of ${slides.length}: ${s.title}`}
                    aria-current={active ? 'true' : undefined}
                    className="group flex-1 text-left pt-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-soft focus-visible:ring-offset-4 focus-visible:ring-offset-forest-deep"
                  >
                    <span className={`block font-sans text-xs tracking-[0.2em] mb-2 transition-colors ${active ? 'text-white' : 'text-white/45 group-hover:text-white/80'}`}>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="relative block h-px bg-white/25 overflow-hidden">
                      {active && (
                        <motion.span
                          key={`fill-${currentSlide}-${playing}`}
                          className="absolute inset-0 origin-left bg-accent-soft"
                          initial={{ scaleX: playing ? 0 : 1 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: playing ? SLIDE_MS / 1000 : 0, ease: 'linear' }}
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous slide"
                className="w-10 h-10 flex items-center justify-center border border-white/25 text-white/80 hover:text-white hover:border-white/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-soft"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next slide"
                className="w-10 h-10 flex items-center justify-center border border-white/25 text-white/80 hover:text-white hover:border-white/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-soft"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
};

export default HeroCarousel;
