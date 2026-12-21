import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowDownRight, ArrowRight } from 'lucide-react';

const COLUMNS = { 2: 'md:grid-cols-2', 3: 'md:grid-cols-3', 4: 'md:grid-cols-2 lg:grid-cols-4' };

/**
 * Links to the parts of a page, or to other pages, as a ruled list: each a title and a line on
 * what it covers, with an arrow that points down for a part of this page (#hash) and across for
 * another page.
 * layout: 'stack' (one under another) or 'row' (side by side from tablet width).
 * fill: in a stack, the rows share the height the list is given, with their text centred, so the
 * list lines up top and bottom with whatever sits beside it in a grid.
 * items: [{ title, description, href }].
 */
const JumpLinks = ({ items, layout = 'stack', fill = false, label, className = '' }) => {
  const row = layout === 'row';

  return (
    <nav aria-label={label} className={`${fill ? 'flex flex-col' : ''} ${className}`}>
      <ul
        className={`border-t border-forest-deep/15 ${row ? `md:grid ${COLUMNS[items.length] || COLUMNS[3]} md:gap-x-10 lg:gap-x-12 md:border-t-0` : ''} ${
          fill ? 'flex-1 flex flex-col' : ''
        }`}
      >
        {items.map((item, index) => {
          const onPage = item.href.startsWith('#');
          const Arrow = onPage ? ArrowDownRight : ArrowRight;
          const linkClass = `group flex-1 flex ${fill ? 'items-center' : 'items-start'} py-6 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent`;
          const content = (
            <span className="flex w-full items-start justify-between gap-6">
              <span>
                <span className="block font-sans font-bold text-lg text-forest-deep group-hover:text-accent transition-colors">
                  {item.title}
                </span>
                {item.description && <span className="block mt-1 text-charcoal-light leading-relaxed">{item.description}</span>}
              </span>
              <Arrow
                aria-hidden="true"
                className={`w-6 h-6 mt-0.5 flex-shrink-0 text-accent transition-transform duration-300 ${
                  onPage ? 'group-hover:translate-x-0.5 group-hover:translate-y-0.5' : 'group-hover:translate-x-1'
                }`}
              />
            </span>
          );
          return (
            <motion.li
              key={item.href}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className={`flex border-b border-forest-deep/15 ${row ? 'md:border-t' : ''} ${fill ? 'flex-1' : ''}`}
            >
              {onPage ? (
                <a href={item.href} className={linkClass}>
                  {content}
                </a>
              ) : (
                <Link to={item.href} className={linkClass}>
                  {content}
                </Link>
              )}
            </motion.li>
          );
        })}
      </ul>
    </nav>
  );
};

export default JumpLinks;
