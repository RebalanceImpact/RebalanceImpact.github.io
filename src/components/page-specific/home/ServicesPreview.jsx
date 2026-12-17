import { Container, Button, SectionHeading } from '../../ui';
import { ServiceCard } from '../../shared';

/** Three service cards with a link to the full list. */
const ServicesPreview = ({ label, title, subtitle, items, ctaText, ctaHref }) => (
  <section className="py-20 md:py-28 bg-sand-light">
    <Container>
      <SectionHeading label={label} title={title} subtitle={subtitle} className="mb-16" />
      <div className="grid md:grid-cols-3 gap-8">
        {items.map((service, index) => (
          <ServiceCard
            key={service.title}
            title={service.title}
            description={service.description}
            icon={service.icon}
            href={service.href}
            index={index}
          />
        ))}
      </div>
      {ctaText && ctaHref && (
        <div className="text-center mt-12">
          <Button href={ctaHref} variant="outline">
            {ctaText}
          </Button>
        </div>
      )}
    </Container>
  </section>
);

export default ServicesPreview;
