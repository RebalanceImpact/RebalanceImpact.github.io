import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PageWrapper, SEOHead } from '../components/layout';
import { Container, SectionHeading, LogoLine } from '../components/ui';
import { HeroSection, ArticleCard, CTABanner } from '../components/shared';
import SchemaMarkup, { generateWebPageSchema, generateBreadcrumbSchema } from '../components/SchemaMarkup';
import { pageMetadata } from '../config/siteMetadata';
import { articleCategories, getArticlesByCategory, getAllArticles } from '../data/esgArticles';
// Pull the original articles directly from Markdown data store
import { getRebalanceArticlesList } from '../data/articleContent';
import { useLanding } from '../hooks/useLanding';

// News & Media page schemas
const newsMediaBreadcrumb = generateBreadcrumbSchema([
  { name: 'Home', url: 'https://www.rebalanceimpact.com/' },
  { name: 'News & Media', url: 'https://www.rebalanceimpact.com/news-media/' }
]);

const newsMediaPageSchema = generateWebPageSchema({
  name: 'News & Industry Insights | Rebalance Impact',
  description: 'Articles by Rebalance Impact on sustainability reporting and regulation, and selected news from South Africa and around the world.',
  url: 'https://www.rebalanceimpact.com/news-media/',
  breadcrumb: newsMediaBreadcrumb
});

// CollectionPage schema for the articles listing
const articlesCollectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "name": "Industry Insights",
  "description": "Sustainability news, regulatory updates and analysis, selected by Rebalance Impact.",
  "url": "https://www.rebalanceimpact.com/news-media/",
  "isPartOf": {
    "@type": "WebSite",
    "name": "Rebalance Impact"
  },
  "about": {
    "@type": "Thing",
    "name": "Environmental, Social, and Governance (ESG)"
  }
};

// Category Filter Component
const CategoryFilter = ({ categories, activeCategory, onCategoryChange }) => {
  const options = [{ id: 'all', label: 'All Articles' }, ...categories.map((c) => ({ id: c, label: c }))];
  return (
    <div className="flex gap-x-6 md:gap-x-8 mb-12 overflow-x-auto [scrollbar-width:none] shadow-[inset_0_-1px_0_rgb(27_63_43/0.15)]">
      {options.map((option) => {
        const active = activeCategory === option.id;
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={active}
            onClick={() => onCategoryChange(option.id)}
            className={`relative flex-shrink-0 whitespace-nowrap py-3 font-sans font-semibold text-sm transition-colors focus:outline-none focus-visible:text-accent ${
              active ? 'text-forest-deep' : 'text-charcoal-light hover:text-forest-deep'
            }`}
          >
            {option.label}
            {active && (
              <motion.span
                layoutId="news-category"
                className="absolute left-0 right-0 bottom-0 h-0.5 bg-accent"
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
};

// Our own articles: the newest large on pine green, the rest as a ruled list beside it. The newest is
// on the first screen, so on the landing page it is in view from the start.
const TeamArticles = ({ articles }) => {
  const [first, ...rest] = articles;
  const landing = useLanding();
  return (
    <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
      <motion.div
        initial={landing ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="lg:col-span-7"
      >
        <Link
          to={first.url}
          className="group relative overflow-hidden flex flex-col justify-end h-full min-h-[24rem] rounded-md bg-forest-deep text-white p-8 lg:p-12 noise-overlay focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-cream"
        >
          <LogoLine shape="leaf" inView className="text-white/15 w-[26rem] -right-28 -top-16 origin-top-right transition-transform duration-[1.5s] group-hover:scale-110" />
          <span className="relative inline-flex items-center gap-2.5 text-sm font-semibold text-accent-soft mb-5">
            <span aria-hidden="true" className="w-2 h-2 bg-accent-soft" />
            Latest from our team
          </span>
          <h3 className="relative font-display font-normal text-3xl lg:text-4xl leading-tight text-balance">{first.title}</h3>
          <p className="relative mt-4 text-white/75 leading-relaxed line-clamp-3 max-w-xl">{first.blurb}</p>
          <span className="relative mt-8 inline-flex items-center gap-2 font-semibold">
            Read the article
            <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </span>
        </Link>
      </motion.div>
      <ol className="lg:col-span-5 border-t border-forest-deep/15">
        {rest.map((article, index) => (
          <motion.li
            key={article.url}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className="border-b border-forest-deep/15"
          >
            <Link to={article.url} className="group grid grid-cols-[1fr_auto] gap-4 py-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent">
              <span>
                <span className="block font-display text-xl text-forest-deep leading-snug group-hover:text-accent transition-colors">{article.title}</span>
                <span className="mt-2 text-sm text-charcoal-light leading-relaxed line-clamp-2">{article.blurb}</span>
              </span>
              <ArrowRight aria-hidden="true" className="w-5 h-5 mt-1 text-accent transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.li>
        ))}
      </ol>
    </div>
  );
};

const NewsMediaPage = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const getFilteredArticles = () => {
    if (activeCategory === 'all') {
      return getAllArticles();
    }
    return getArticlesByCategory(activeCategory).map((article) => ({
      ...article,
      category: activeCategory,
    }));
  };

  const filteredArticles = getFilteredArticles();
  const rebalanceArticles = getRebalanceArticlesList();

  return (
    <PageWrapper>
      <SEOHead
        title={pageMetadata.newsMedia.title}
        description={pageMetadata.newsMedia.description}
        canonicalPath="/news-media/"
      />
      <SchemaMarkup schemas={[newsMediaPageSchema, articlesCollectionSchema]} />

      {/* Hero Section */}
      <HeroSection
        variant="inner"
        title="Industry Insights"
        subtitle="Our own articles on reporting and regulation, and a selection of news from South Africa and around the world."
        breadcrumb={[{ label: 'Industry Insights' }]}
      />

      {/* Rebalance Impact Original Insights Section */}
      {rebalanceArticles && rebalanceArticles.length > 0 && (
        <section className="py-20 md:py-28 bg-cream">
          <Container>
            <SectionHeading
              opening
              title="From Our Team"
              subtitle="Articles by our team on reporting standards, regulation and what they mean in practice."
              layout="split"
              className="mb-12 md:mb-16"
            />
            <TeamArticles articles={rebalanceArticles} />
          </Container>
        </section>
      )}

      {/* Articles Section */}
      <section className="py-20 md:py-28 bg-sand-light">
        <Container>
          <SectionHeading
            title="Sustainability News"
            subtitle="Selected news from companies and regulators, with links to the original sources."
            layout="split"
            className="mb-12"
          />

          {/* Category Filter */}
          <CategoryFilter
            categories={articleCategories}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />

          {/* Articles Grid */}
          <motion.div
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredArticles.map((article, index) => (
                <ArticleCard
                  key={`${article.category}-${article.title}`}
                  title={article.title}
                  url={article.url}
                  blurb={article.blurb}
                  category={article.category}
                  index={index}
                />
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Empty State */}
          {filteredArticles.length === 0 && (
            <div className="text-center py-12">
              <p className="text-charcoal-light">
                No articles found in this category.
              </p>
            </div>
          )}
        </Container>
      </section>

      {/* Subscribe Section */}
      <CTABanner
        title="Stay Updated"
        subtitle="Want our new articles when they come out? Get in touch and let us know."
        ctaText="Contact Us"
        ctaHref="/sustainability/#contact-and-quote"
        variant="cream"
      />
    </PageWrapper>
  );
};

export default NewsMediaPage;
