import { Container, SectionHeading, Sprout } from '../../ui';

/**
 * The industries we work with, as a slow ticker of names set between small leaves from the logo,
 * on pine green. It pauses while pointed at; with reduced motion the names simply wrap.
 * content: industries in src/data/taxAccounting.js ({ title, names }).
 */
const IndustryBand = ({ content }) => {
  // The ticker runs two copies of the list end to end, so it loops without a seam
  const row = (copy) => (
    <ul
      aria-hidden={copy ? 'true' : undefined}
      className={`flex shrink-0 items-center ${copy ? 'motion-reduce:hidden' : 'motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:gap-y-4'}`}
    >
      {content.names.map((name) => (
        <li key={name} className="flex items-center">
          <span className="px-6 md:px-10 font-display text-3xl md:text-5xl leading-tight text-sand-light whitespace-nowrap">
            {name}
          </span>
          <Sprout className="w-6 md:w-8 text-byakuroku/70" />
        </li>
      ))}
    </ul>
  );

  return (
    <section className="py-20 md:py-24 bg-forest-deep noise-overlay overflow-hidden">
      <Container>
        <SectionHeading title={content.title} align="left" size="medium" theme="dark" className="mb-10 md:mb-14" />
      </Container>
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none motion-reduce:w-auto motion-reduce:px-4">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
};

export default IndustryBand;
