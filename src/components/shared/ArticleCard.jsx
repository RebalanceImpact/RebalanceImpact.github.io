import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';

// A small coloured square before each category name
const categoryColours = {
  'Global Industry Leaders': 'bg-indigo',
  'South African Leaders': 'bg-forest',
  'Regulatory Updates': 'bg-ochre',
  'Original Insight': 'bg-accent',
};

/**
 * ArticleCard component - News/article preview card. The whole card is the link: our own
 * articles open on the site, news from elsewhere in a new tab.
 */
const ArticleCard = forwardRef(({
  title,
  url,
  blurb,
  category,
  index = 0,
}, ref) => {
  const internal = url?.startsWith('/');
  const cardClass = 'group h-full flex flex-col bg-white border border-forest-deep/10 rounded-md p-6 transition-[transform,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-lg hover:border-forest-deep/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-cream';

  const body = (
    <>
      <span className="inline-flex items-center gap-2 text-xs font-semibold text-charcoal-light mb-4">
        <span aria-hidden="true" className={`w-1.5 h-1.5 ${categoryColours[category] || 'bg-sage'}`} />
        {category}
      </span>
      <h3 className="font-sans font-semibold text-lg text-forest-deep mb-3 group-hover:text-accent transition-colors line-clamp-3">
        {title}
      </h3>
      <p className="text-charcoal-light text-sm leading-relaxed flex-grow line-clamp-3 mb-5">
        {blurb}
      </p>
      <span className="inline-flex items-center gap-2 text-accent font-semibold text-sm">
        Read Article
        {internal ? (
          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        ) : (
          <ExternalLink className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        )}
      </span>
    </>
  );

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      layout
    >
      {internal ? (
        <Link to={url} className={cardClass}>{body}</Link>
      ) : (
        <a href={url} target="_blank" rel="noopener noreferrer" className={cardClass}>
          {body}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      )}
    </motion.div>
  );
});

ArticleCard.displayName = 'ArticleCard';

export default ArticleCard;
