import { useParams, Navigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { PageWrapper, SEOHead } from '../components/layout';
import { Container, LogoLine } from '../components/ui';
import SchemaMarkup from '../components/SchemaMarkup';
import { getArticleBySlug } from '../data/articleContent';
import MarkdownLink from '../components/MarkdownLink';

const ArticlePage = () => {
  const { slug } = useParams();
  const article = getArticleBySlug(slug);

  if (!article) {
    return <Navigate to="/news-media" replace />;
  }

  // Generate dynamic schema for the active article
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": article.title,
    "author": {
      "@type": "Organization",
      "name": article.author
    },
    "datePublished": article.datePublished,
    "description": article.blurb,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://www.rebalanceimpact.com/insights/${slug}/`
    }
  };

  return (
    <PageWrapper>
      <SEOHead
        title={`${article.seoTitle || article.title} | Rebalance Impact`}
        description={article.seoDescription || article.blurb}
        ogTitle={article.title}
        canonicalPath={`/insights/${slug}/`}
      />
      <SchemaMarkup schemas={[articleSchema]} />

      <header className="relative overflow-hidden bg-forest-deep noise-overlay text-white pt-[calc(var(--header-h)+3rem)] pb-20 px-6">
        <LogoLine shape="leaf" className="text-white/10 w-[28rem] -right-40 -bottom-20 md:w-[38rem] md:-right-24 md:-bottom-28" />
        <Container size="narrow" className="relative">
          <p className="flex items-center gap-2.5 text-accent-soft font-semibold text-sm mb-4">
            <span aria-hidden="true" className="w-2 h-2 bg-accent-soft" />
            {article.category}
          </p>
          <h1 className="font-display text-4xl md:text-5xl leading-tight mb-6">
            {article.title}
          </h1>
          <div className="flex items-center text-sm text-sand-light gap-4">
            <span>By {article.author}</span>
            <span>•</span>
            <span>{new Date(article.datePublished).toLocaleDateString('en-GB', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}</span>
          </div>
        </Container>
      </header>

      <section className="py-16 bg-cream text-charcoal font-sans leading-relaxed">
        <Container size="narrow">
          {/* The prose class triggers Tailwind Typography to style the markdown */}
          <div className="
            prose prose-lg max-w-none mb-20
            prose-headings:font-display 
            prose-h2:text-sandstone !important
            prose-h3:text-sandstone !important
            prose-a:text-forest 
            prose-a:font-bold 
            prose-a:underline 
            prose-a:decoration-accent
            hover:prose-a:text-accent
            prose-p:my-6 prose-p:leading-relaxed
            prose-p:mb-8 first:prose-p:mt-0
            prose-blockquote:border-l-accent 
            prose-blockquote:bg-white 
            prose-blockquote:p-4 
            prose-blockquote:rounded-r
            prose-strong:font-semibold
            prose-em:italic
            prose-ol:pl-6 prose-ul:pl-6
            prose-li:marker:text-accent
          ">
            <ReactMarkdown components={{ a: MarkdownLink }}>
              {article.content}
            </ReactMarkdown>
          </div>
        </Container>
      </section>
    </PageWrapper>
  );
};

export default ArticlePage;