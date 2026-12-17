import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { PageWrapper, SEOHead } from '../components/layout';
import { Container, Button } from '../components/ui';
import { CTABanner, VideoPlayer } from '../components/shared';
import {
  HeroCarousel, FeatureCard, ValueProps, ServicesPreview, StatsSection, ContactSection,
} from '../components/page-specific/home';
import SchemaMarkup, { organizationSchema, websiteSchema, generateWebPageSchema, generateBreadcrumbSchema } from '../components/SchemaMarkup';
import { pageMetadata } from '../config/siteMetadata';
import { sections } from '../config/sections';
import { variants } from '../config/motion';
import { heroSlides } from '../data/heroSlides';
import { services } from '../data/services';
import { stats } from '../data/kpis';
import { articles } from '../data/articleContent';
import { rebalanceReportingVideos } from '../data/rebalanceReporting';

/**
 * Sustainability home (/sustainability/). The site's front door (/) is the choice page
 * between Sustainability and Tax & Accounting (ChoicePage.jsx).
 */
const PAGE_URL = 'https://www.rebalanceimpact.com/sustainability/';

const homePageSchema = generateWebPageSchema({
  name: pageMetadata.home.title,
  description: pageMetadata.home.description,
  url: PAGE_URL,
  breadcrumb: generateBreadcrumbSchema([
    { name: 'Home', url: 'https://www.rebalanceimpact.com/' },
    { name: 'Sustainability', url: PAGE_URL },
  ]),
});

const rebalanceReportingHighlights = [
  'Drafted in your voice, from your data',
  'Every figure traced to its source',
  'Systematic, repeatable and audit-ready',
  'Expert human review on every output',
  'One portal for your whole team',
];

const valueProps = [
  {
    number: '01',
    title: 'Expert Team',
    description: 'Chartered Accountants and Environmental Scientists bringing both financial rigor and climate expertise.',
  },
  {
    number: '02',
    title: 'Practical Solutions',
    description: 'We bridge technical insights with strategic business goals to deliver actionable, sustainable strategies.',
  },
  {
    number: '03',
    title: 'Data-Driven',
    description: 'Transform your financial and non-financial data into compelling insights with our analytics and visualization capabilities.',
  },
];

// Updated: FeaturedInsightSection
// Added `articles` and `featuredSlug` as props to allow manual overrides.
const FeaturedInsightSection = ({ articles = [], featuredSlug = null }) => {
  // 1. Check for a manually featured article first
  const manuallyFeatured = featuredSlug 
    ? articles.find((a) => a.slug === featuredSlug) 
    : null;

  // 2. Sort articles by date (newest first) for the fallback
  const latestArticle = [...articles].sort(
    (a, b) => new Date(b.datePublished) - new Date(a.datePublished)
  )[0];

  // 3. Determine which article to display
  const displayArticle = manuallyFeatured || latestArticle;

  // Render nothing if no articles exist
  if (!displayArticle) return null;

  return (
    <section className="py-12 bg-cream border-b border-forest/10">
      <Container>
        <motion.div
          variants={variants.fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-8 md:p-10 shadow-sm border border-forest/10 relative overflow-hidden flex flex-col lg:flex-row lg:items-center justify-between gap-8"
        >
          {/* Decorative left accent */}
          <div className="absolute top-0 left-0 w-2 h-full bg-forest" />
          
          <div className="flex-1">
            <div className="flex items-center gap-4 mb-4">
              <span className="px-3 py-1 bg-forest/10 text-forest font-semibold text-xs rounded-full tracking-wider uppercase">
                {manuallyFeatured ? 'Featured Insight' : 'Latest Insight'}
              </span>
              <span className="text-charcoal-light text-sm font-medium">
                {new Date(displayArticle.datePublished).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                  timeZone: 'UTC'
                })}
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-display text-forest-deep mb-3 leading-tight">
              {displayArticle.title}
            </h2>
            <p className="text-charcoal-light leading-relaxed max-w-3xl">
              {displayArticle.blurb}
            </p>
          </div>
          
          <div className="shrink-0 lg:mt-0 mt-4">
            <Button
              href={`/insights/${displayArticle.slug}/`}
              variant="primary"
              icon={ArrowRight}
            >
              Read Article
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

// Main HomePage Component
const HomePage = () => {
  return (
    <PageWrapper>
      <SEOHead
        title={pageMetadata.home.title}
        description={pageMetadata.home.description}
        canonicalPath={sections.sustainability.home}
      />
      <SchemaMarkup schemas={[organizationSchema, websiteSchema, homePageSchema]} />
      <HeroCarousel slides={heroSlides} />
      <FeatureCard
        badge="New from Rebalance Impact"
        title="RebalanceReporting"
        lead="AI-driven drafting and workspace for annual and impact reports."
        text="Spend less time drafting text and design, and more time on review and the impact behind your numbers. Your data and past reports become a first draft, ready for your team to edit, review and sign off in one shared portal."
        highlights={rebalanceReportingHighlights}
        ctaText="Explore RebalanceReporting"
        ctaHref="/rebalance-reporting/"
        media={
          <VideoPlayer
            src={rebalanceReportingVideos.overview.src}
            poster={rebalanceReportingVideos.overview.poster}
            title={rebalanceReportingVideos.overview.title}
            duration={rebalanceReportingVideos.overview.duration}
          />
        }
      />
      <FeaturedInsightSection articles={articles} featuredSlug="private-non-listed-companies-and-ISSB" />
      <ValueProps items={valueProps} />
      <ServicesPreview
        label="What We Do"
        title="Our Services"
        subtitle="Comprehensive integrated consulting services tailored to your business needs."
        items={services.slice(0, 3)}
        ctaText="View All Services"
        ctaHref="/esg-services/"
      />
      <StatsSection stats={stats} />
      <CTABanner
        title={
          <>
            Ready to make an <span className="text-forest">Impact?</span>
          </>
        }
        subtitle="Partner with us to build business practices that drive real results."
        ctaText="Get Started"
        ctaHref={sections.sustainability.contactHref}
      />
      <ContactSection
        subtitle="Ready to transform your business approach? Let's discuss how we can help your organization leverage its financial and non-financial data for a robust long-term strategy."
      />
    </PageWrapper>
  );
};

export default HomePage;
