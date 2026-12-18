import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageWrapper, SEOHead } from '../components/layout';
import { Container, SectionHeading, Button } from '../components/ui';
import { HeroSection, StepsTimeline, IndexList, ParallaxImage, ScreenshotFrame } from '../components/shared';
import SchemaMarkup, { esgServicesSchema, professionalServiceSchema, generateWebPageSchema, generateBreadcrumbSchema } from '../components/SchemaMarkup';
import { pageMetadata } from '../config/siteMetadata';
import { sections } from '../config/sections';
import { variants, transitions } from '../config/motion';
import { coreServices } from '../data/services';
import { motion } from 'framer-motion';

const EASE = [0.16, 1, 0.3, 1];

const workSteps = [
  { title: 'Discovery', description: 'Your business, the challenges you face and what you want to achieve.' },
  { title: 'Assessment', description: 'Where you stand today, and where the gaps and opportunities are.' },
  { title: 'Strategy', description: 'A roadmap that fits your objectives and your resources.' },
  { title: 'Implementation', description: 'Putting the plan into practice, with support and progress checks along the way.' },
];

const reasons = [
  { title: 'Experience across many industry sectors' },
  { title: 'Recommendations sized to your team, systems and budget' },
  { title: 'Work grounded in your own data, with results you can measure' },
  { title: 'Support that continues after the first report' },
];

// One service: the text on one side, the picture on the other, swapping sides down the page
const ServiceRow = ({ service, index }) => {
  const flip = index % 2 !== 0;
  return (
    <article className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, ease: EASE }}
        className={`lg:col-span-5 ${flip ? 'lg:order-2 lg:col-start-8' : ''}`}
      >
        <span className="block font-display text-7xl leading-none text-byakuroku mb-6">
          {String(service.id).padStart(2, '0')}
        </span>
        <h3 className="font-display font-normal text-3xl md:text-4xl text-forest-deep leading-tight mb-5 text-balance">
          {service.title}
        </h3>
        <p className="text-charcoal-light text-lg leading-relaxed">
          {service.description}
        </p>
        {service.note && (
          <p className="mt-5 pl-5 border-l-2 border-accent text-charcoal leading-relaxed">
            {service.note}
          </p>
        )}
        <ul className="mt-8 border-t border-forest-deep/10">
          {service.features.map((feature) => (
            <li key={feature} className="flex items-baseline gap-4 py-3 border-b border-forest-deep/10 text-charcoal">
              <span aria-hidden="true" className="w-3 h-px bg-accent flex-shrink-0 translate-y-[-0.3em]" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
        {service.link && (
          <Link
            to={service.link.href}
            className="group mt-8 inline-flex items-center gap-2 font-semibold text-accent hover:text-accent-hover transition-colors"
          >
            {service.link.label}
            <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
        className={`lg:col-span-7 ${flip ? 'lg:order-1 lg:col-start-1 lg:row-start-1' : ''}`}
      >
        {service.screenshot ? (
          <ScreenshotFrame
            image={{ src: service.image, alt: service.imageAlt, width: service.imageWidth, height: service.imageHeight }}
            label="Sustainability dashboard"
            href={service.imageHref}
            linkLabel="Open the demo dashboard on Data Solutions"
          />
        ) : (
          <ParallaxImage
            src={service.image}
            alt={`${service.title} - Rebalance Impact Core Services`}
            sheet={flip ? 'left' : 'right'}
            className="aspect-[4/3]"
          />
        )}
      </motion.div>
    </article>
  );
};

// ESG Services page schemas
const servicesBreadcrumb = generateBreadcrumbSchema([
  { name: 'Home', url: 'https://www.rebalanceimpact.com/' },
  { name: 'Core Services', url: 'https://www.rebalanceimpact.com/esg-services/' }
]);

const servicesPageSchema = generateWebPageSchema({
  name: 'Sustainability Consulting Services | Rebalance Impact',
  description: 'Consulting services including annual and sustainability reporting, climate risk assessment, data analytics and stakeholder engagement.',
  url: 'https://www.rebalanceimpact.com/esg-services/',
  breadcrumb: servicesBreadcrumb
});

const ESGServicesPage = () => {
  return (
    <PageWrapper>
      <SEOHead
        title={pageMetadata.esgServices.title}
        description={pageMetadata.esgServices.description}
        canonicalPath="/esg-services/"
      />
      <SchemaMarkup schemas={[esgServicesSchema, professionalServiceSchema, servicesPageSchema]} />

      {/* Hero Section */}
      <HeroSection
        variant="inner"
        title="Core Services"
        subtitle="Sustainability reporting, data and strategy, from a team that understands both the finance and the science."
        breadcrumb={[{ label: 'Core Services' }]}
      />

      {/* Core Services Section */}
      <section className="py-24 md:py-32 bg-cream overflow-x-clip">
        <Container>
          <SectionHeading
            title="What We Offer"
            subtitle="Reporting and disclosure, data management and strategic advice."
            layout="split"
            className="mb-16 md:mb-24"
          />

          <div className="space-y-24 md:space-y-32">
            {coreServices.map((service, index) => (
              <ServiceRow key={service.id} service={service} index={index} />
            ))}
          </div>
        </Container>
      </section>

      {/* Process Section */}
      <section className="py-24 md:py-32 bg-sand-light">
        <Container>
          <SectionHeading
            title="How We Work"
            subtitle="Four stages, from understanding where you are to putting the plan into practice."
            layout="split"
            className="mb-16 md:mb-20"
          />
          <StepsTimeline steps={workSteps} />
        </Container>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 md:py-32 bg-cream">
        <Container>
          <div className="grid lg:grid-cols-12 gap-14 lg:gap-16">
            <motion.div
              variants={variants.fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={transitions.default}
              className="lg:col-span-6"
            >
              <SectionHeading
                title="Why Work With Us"
                align="left"
                animate={false}
              />
              <IndexList items={reasons} className="mt-10 border-b border-forest-deep/15" />
              <div className="mt-10">
                <Button href={sections.sustainability.contactHref} variant="primary" size="large" icon={ArrowRight}>
                  Get a Quote
                </Button>
              </div>
            </motion.div>

            <motion.figure
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.15 }}
              className="lg:col-span-5 lg:col-start-8 lg:pt-28"
            >
              <span aria-hidden="true" className="block w-2 h-2 bg-accent mb-8" />
              <p className="font-display text-3xl md:text-4xl text-forest-deep leading-snug text-balance">
                Our Chartered Accountants and Environmental Scientists work on the same projects, so your
                reporting holds up on the numbers and on the science.
              </p>
            </motion.figure>
          </div>
        </Container>
      </section>
    </PageWrapper>
  );
};

export default ESGServicesPage;
