import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PageWrapper, SEOHead } from '../components/layout';
import { Container } from '../components/ui';
import { VideoPlayer } from '../components/shared';
import {
  HeroCarousel, FeatureCard, ValueProps, ServicesPreview, ContactSection,
} from '../components/page-specific/home';
import SchemaMarkup, { organizationSchema, websiteSchema, generateWebPageSchema, generateBreadcrumbSchema } from '../components/SchemaMarkup';
import { pageMetadata } from '../config/siteMetadata';
import { sections } from '../config/sections';
import { variants } from '../config/motion';
import { heroSlides } from '../data/heroSlides';
import { services } from '../data/services';
import { articles } from '../data/articleContent';
import { reportTypes } from '../data/rebalanceReporting';

// The feature shows the annual reports video
const featureVideo = reportTypes.annual.video;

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
    description: 'Chartered Accountants and Environmental Scientists bringing both financial rigour and climate expertise.',
  },
  {
    number: '02',
    title: 'Practical Solutions',
    description: 'Technical findings turned into steps that fit your business goals, so the advice gets used.',
  },
  {
    number: '03',
    title: 'Data-Driven',
    description: 'Your financial and non-financial data, checked and shown clearly, so decisions rest on facts.',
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

  // An article strip on deep indigo between the feature and the rest of the page
  return (
    <section className="bg-indigo text-white noise-overlay">
      <Container>
        <motion.div
          variants={variants.fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Link
            to={`/insights/${displayArticle.slug}/`}
            className="group grid lg:grid-cols-12 gap-6 lg:gap-10 items-center py-12 md:py-14 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-soft focus-visible:ring-offset-4 focus-visible:ring-offset-indigo"
          >
            <div className="lg:col-span-3 flex lg:flex-col gap-x-4 gap-y-2 text-sm">
              <span className="inline-flex items-center gap-2.5 font-semibold text-accent-soft">
                <span aria-hidden="true" className="w-2 h-2 bg-accent-soft" />
                {manuallyFeatured ? 'Featured Insight' : 'Latest Insight'}
              </span>
              <span className="text-white/60">
                {new Date(displayArticle.datePublished).toLocaleDateString('en-GB', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                  timeZone: 'UTC'
                })}
              </span>
            </div>
            <div className="lg:col-span-8">
              <h2 className="text-2xl md:text-3xl font-display leading-tight text-balance transition-colors group-hover:text-sandstone">
                {displayArticle.title}
              </h2>
              <p className="mt-3 text-white/70 leading-relaxed line-clamp-2">
                {displayArticle.blurb}
              </p>
            </div>
            <div className="lg:col-span-1 lg:justify-self-end">
              <span className="inline-flex items-center gap-2 lg:gap-0">
                <span className="lg:sr-only font-semibold text-sm">Read the article</span>
                <span aria-hidden="true" className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center transition-colors duration-300 group-hover:bg-accent group-hover:border-accent">
                  <ArrowUpRight className="w-5 h-5 transition-transform duration-300 group-hover:rotate-45" />
                </span>
              </span>
            </div>
          </Link>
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
            src={featureVideo.src}
            poster={featureVideo.poster}
            title={featureVideo.title}
            duration={featureVideo.duration}
          />
        }
      />
      <FeaturedInsightSection articles={articles} featuredSlug="private-non-listed-companies-and-ISSB" />
      <ValueProps items={valueProps} />
      <ServicesPreview
        title="What We Do"
        subtitle="Sustainability reporting, data and strategy, backed by financial and scientific expertise."
        items={services.slice(0, 3)}
        ctaText="View All Services"
        ctaHref="/esg-services/"
      />
      <ContactSection
        title="Talk to us about your sustainability work"
        subtitle="Reporting, data or strategy: tell us where you are, and we'll come back to you with where to start."
      />
    </PageWrapper>
  );
};

export default HomePage;
