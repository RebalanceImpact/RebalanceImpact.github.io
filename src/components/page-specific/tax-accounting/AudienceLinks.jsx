import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/**
 * The two audiences side by side, each a card that leads to its own page, with links to the
 * main parts of that page beneath. audiences: audiences in src/data/taxAccounting.js.
 */
const AudienceLinks = ({ audiences }) => (
  <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
    {audiences.map((audience, index) => (
      <motion.div
        key={audience.id}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45, delay: index * 0.1 }}
        className="flex flex-col rounded-md bg-white border border-forest-deep/15 p-6 md:p-8"
      >
        <Link to={audience.href} className="group flex items-start gap-4 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent">
          <span className="w-12 h-12 rounded-sm bg-sand-light flex items-center justify-center flex-shrink-0">
            <audience.icon className="w-6 h-6 text-forest-deep" aria-hidden="true" />
          </span>
          <span className="flex-1 min-w-0">
            <span className="flex items-center justify-between gap-3">
              <span className="font-display text-2xl text-forest-deep group-hover:text-accent transition-colors">{audience.label}</span>
              <ArrowRight className="w-5 h-5 flex-shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </span>
            <span className="block mt-2 text-charcoal-light leading-relaxed">{audience.description}</span>
          </span>
        </Link>
        <ul className="mt-6 border-t border-forest-deep/10">
          {audience.links.map((link) => (
            <li key={link.href} className="border-b border-forest-deep/10">
              <Link
                to={link.href}
                className="group flex items-center justify-between gap-4 py-3 text-charcoal hover:text-forest-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
              >
                {link.label}
                <ArrowRight className="w-4 h-4 flex-shrink-0 text-forest-deep/30 transition-all duration-300 group-hover:text-accent group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </motion.div>
    ))}
  </div>
);

export default AudienceLinks;
