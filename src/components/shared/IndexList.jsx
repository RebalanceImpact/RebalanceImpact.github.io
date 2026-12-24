import { motion } from 'framer-motion';

const EASE = [0.16, 1, 0.3, 1];

/**
 * A numbered list between hairlines, like the index of a book; the rule above an entry inks
 * itself in on hover. items: [{ title, description }]. columns: 1 or 2. theme: 'light' or 'dark'.
 * start: the first number (to carry numbering on from an earlier list). titleAs: the titles' heading level.
 */
const IndexList = ({ items, columns = 1, theme = 'light', start = 1, titleAs = 'h3', className = '' }) => {
  const dark = theme === 'dark';
  const Title = titleAs;
  return (
    <ol className={`grid ${columns === 2 ? 'md:grid-cols-2 md:gap-x-12 lg:gap-x-20' : ''} ${className}`}>
      {items.map((item, index) => (
        <motion.li
          key={item.title}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, ease: EASE, delay: (index % (columns === 2 ? 2 : 1)) * 0.08 }}
          className={`group relative grid grid-cols-[2.75rem_1fr] gap-x-3 py-7 border-t ${dark ? 'border-white/15' : 'border-forest-deep/15'}`}
        >
          <span
            aria-hidden="true"
            className={`absolute left-0 right-0 -top-px h-px origin-left scale-x-0 transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:scale-x-100 ${dark ? 'bg-accent-soft' : 'bg-accent'}`}
          />
          <span className={`font-display text-xl leading-7 transition-colors duration-300 ${dark ? 'text-white/40 group-hover:text-accent-soft' : 'text-sage group-hover:text-accent'}`}>
            {String(start + index).padStart(2, '0')}
          </span>
          <div>
            <Title className={`font-sans font-semibold text-lg leading-7 ${dark ? 'text-white' : 'text-forest-deep'}`}>{item.title}</Title>
            {item.description && (
              <p className={`mt-2 leading-relaxed ${dark ? 'text-sand-light/80' : 'text-charcoal-light'}`}>{item.description}</p>
            )}
          </div>
        </motion.li>
      ))}
    </ol>
  );
};

export default IndexList;
