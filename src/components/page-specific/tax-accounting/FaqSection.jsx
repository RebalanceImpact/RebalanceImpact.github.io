import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Container, SectionHeading, Button } from '../../ui';
import { Accordion } from '../../shared';
import { sections } from '../../../config/sections';

/** Questions: the heading on the left, the answers on the right. */
export const FaqSection = ({ id, title, items, className = '', children }) => (
  <section id={id} className={`py-20 md:py-28 ${className}`}>
    <Container>
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
        <SectionHeading title={title} align="left" size="medium" className="lg:col-span-4" />
        <div className="lg:col-span-8">
          <Accordion items={items} id={id} />
          {children}
        </div>
      </div>
    </Container>
  </section>
);

/** Under a page's questions: a quote, and the page for the other audience. */
export const OtherPagePrompt = ({ text, linkText, href }) => (
  <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-4">
    <Button href={sections.taxAccounting.contactHref} variant="primary" icon={ArrowRight}>
      Get a Quote
    </Button>
    <span className="text-charcoal-light">
      {text}{' '}
      <Link to={href} className="inline-flex items-center gap-1 font-semibold text-accent hover:text-accent-hover">
        {linkText}
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </Link>
    </span>
  </div>
);
