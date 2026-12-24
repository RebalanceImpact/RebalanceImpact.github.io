import { Container, Rise } from '../../ui';

/**
 * The top of a Tax & Accounting page that has no banner: the page's h1 and a short intro side by
 * side, under the fixed header, then whatever the page puts below (`children`).
 */
const TaxPageOpener = ({ id, title, intro, className = 'bg-cream', children }) => (
  <section id={id} className={`${className} pt-[calc(var(--header-h)+3rem)] md:pt-[calc(var(--header-h)+4.5rem)] pb-20 md:pb-28`}>
    <Container>
      <div className="grid lg:grid-cols-12 gap-6 lg:gap-12 lg:items-end mb-12 md:mb-16">
        <Rise
          as="h1"
          y={12}
          className="lg:col-span-7 font-display text-4xl md:text-5xl lg:text-6xl text-forest-deep leading-[1.1] text-balance"
        >
          {title}
        </Rise>
        <Rise
          as="p"
          y={12}
          delay={0.1}
          className="lg:col-span-5 text-lg text-charcoal-light leading-relaxed"
        >
          {intro}
        </Rise>
      </div>
      {children}
    </Container>
  </section>
);

export default TaxPageOpener;
