import { ArrowDownRight } from 'lucide-react';
import { PageWrapper, SEOHead } from '../components/layout';
import { Container, SectionHeading } from '../components/ui';
import { HeroSection, CTABanner, StepsTimeline, FeatureExplorer, IndexList } from '../components/shared';
import SchemaMarkup, { generateWebPageSchema, generateBreadcrumbSchema } from '../components/SchemaMarkup';
import DemoDashboard from '../components/page-specific/data-kpis/DemoDashboard';
import SectionNav from '../components/page-specific/data-kpis/SectionNav';
import { pageMetadata } from '../config/siteMetadata';
import { useSection } from '../hooks/useSection';
import { variants, transitions } from '../config/motion';
import { dataProcess, dataServices, automationTasks, capabilities } from '../data/kpis';
import { motion } from 'framer-motion';

// Data KPIs page schemas
const dataKPIsBreadcrumb = generateBreadcrumbSchema([
  { name: 'Home', url: 'https://www.rebalanceimpact.com/' },
  { name: 'Data & KPIs', url: 'https://www.rebalanceimpact.com/data-kpis/' }
]);

const dataKPIsPageSchema = generateWebPageSchema({
  name: 'Data Solutions | Rebalance Impact',
  description: 'Data management, analytics, interactive dashboards and automation for financial and non-financial data.',
  url: 'https://www.rebalanceimpact.com/data-kpis/',
  breadcrumb: dataKPIsBreadcrumb
});

// "On this page" groups for the section bar
const pageSections = [
  {
    id: 'data-group',
    label: 'Data & Insights',
    children: [
      { id: 'dashboard', label: 'Interactive Dashboard' },
      { id: 'methodology', label: 'How We Handle Your Data' },
    ],
  },
  {
    id: 'automation-group',
    label: 'Automation',
    children: [
      { id: 'automation', label: 'What We Automate' },
      { id: 'capabilities', label: 'Platform Capabilities' },
    ],
  },
];

// Software Application schema for the dashboard
const dashboardSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "Rebalance Impact Dashboard",
  "applicationCategory": "BusinessApplication",
  "operatingSystem": "Web Browser",
  "description": "Interactive performance dashboards for monitoring sustainability, health and safety, climate-related financial metrics and day-to-day business performance.",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD"
  },
  "provider": {
    "@type": "Organization",
    "name": "Rebalance Impact"
  }
};

// Also shown at /tax-accounting/data-solutions/, where the demo opens on the Business dashboard
// and the canonical link points here (/data-kpis/)
const DataKPIsPage = () => {
  const section = useSection();
  const initialView = section?.id === 'taxAccounting' ? 'business' : 'sustainability';

  return (
    <PageWrapper>
      <SEOHead
        title={pageMetadata.dataKpis.title}
        description={pageMetadata.dataKpis.description}
        canonicalPath="/data-kpis/"
      />
      <SchemaMarkup schemas={[dataKPIsPageSchema, dashboardSchema]} />

      {/* Hero Section */}
      <HeroSection
        variant="inner"
        title="Data Solutions"
        subtitle="We collect, check and organise your data, build dashboards on it and automate the routine work, so your team spends less time on spreadsheets."
        breadcrumb={[{ label: 'Data Solutions' }]}
      />

      {/* Page contents: sticky dropdown on smaller screens, sidebar on large screens */}
      <div className="xl:grid xl:grid-cols-[14rem_minmax(0,1fr)]">
      <SectionNav sections={pageSections} />

      <div className="min-w-0">
      {/* Intro Section */}
      <section className="py-20 md:py-28 bg-cream">
        <Container>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-end">
            <motion.p
              variants={variants.fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={transitions.default}
              className="lg:col-span-7 font-display text-3xl md:text-4xl text-forest-deep leading-snug text-balance"
            >
              We bring your financial and non-financial data together in one place, monitor it through
              interactive dashboards, and automate the routine work around it.
            </motion.p>

            <ul className="lg:col-span-5 border-t border-forest-deep/15">
              {dataServices.map((service, index) => (
                <motion.li
                  key={service.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="border-b border-forest-deep/15"
                >
                  <a href={service.href} className="group flex items-start justify-between gap-6 py-6">
                    <span>
                      <span className="block font-sans font-bold text-lg text-forest-deep group-hover:text-accent transition-colors">
                        {service.title}
                      </span>
                      <span className="block mt-1 text-charcoal-light leading-relaxed">{service.description}</span>
                    </span>
                    <ArrowDownRight
                      aria-hidden="true"
                      className="w-6 h-6 mt-0.5 flex-shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    />
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Interactive Dashboard Section */}
      <section id="dashboard" className="scroll-mt-32 xl:scroll-mt-20 py-20 md:py-28 bg-sand-light">
        <Container size="wide">
          <SectionHeading
            title="Try the Dashboard"
            subtitle="Click a chart, a month or a category to see how the demo responds."
            layout="split"
            className="mb-12"
          />
          <DemoDashboard initialView={initialView} />
          <p className="mt-8 max-w-3xl mx-auto text-center text-charcoal-light leading-relaxed">
            These dashboards are examples. Every dashboard we build is set up around what you want to see and
            the measures that matter most to your business.
          </p>
        </Container>
      </section>

      {/* Data Process Section */}
      <section id="methodology" className="scroll-mt-32 xl:scroll-mt-20 py-20 md:py-28 bg-cream">
        <Container>
          <SectionHeading
            title="How We Handle Your Data"
            subtitle="How data moves from your systems into reports you can trust."
            layout="split"
            className="mb-16 md:mb-20"
          />
          <StepsTimeline steps={dataProcess} />
        </Container>
      </section>

      {/* Automation Section */}
      <section id="automation" className="scroll-mt-32 xl:scroll-mt-20 py-20 md:py-28 bg-sand-light">
        <Container>
          <SectionHeading
            title="Less Time on Routine Work"
            subtitle="Data capture, reconciliations and reporting can take days every month. We automate these repetitive tasks so your team can focus on what matters."
            layout="split"
            className="mb-14 md:mb-16"
          />
          <FeatureExplorer id="automation-tasks" items={automationTasks} />
        </Container>
      </section>

      {/* Features Section */}
      <section id="capabilities" className="scroll-mt-32 xl:scroll-mt-20 py-20 md:py-28 bg-cream">
        <Container>
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
            <SectionHeading
              title="What Our Platform Offers"
              align="left"
              className="lg:col-span-4"
            />
            <IndexList items={capabilities} columns={2} className="lg:col-span-8" />
          </div>
        </Container>
      </section>
      </div>
      </div>

      {/* CTA Banner */}
      <CTABanner
        title="See what your data can tell you"
        subtitle="We'll walk you through the dashboards with your own reporting in mind."
        ctaText="Request a Demo"
      />
    </PageWrapper>
  );
};

export default DataKPIsPage;
