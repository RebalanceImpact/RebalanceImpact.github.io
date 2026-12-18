import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, X } from 'lucide-react';
import { contactInfo } from '../../config/navigation';
import Button from '../ui/Button';

/**
 * Slide-in menu below 1280px wide, with the menu of the section on screen.
 * (The section switch stays visible above the header.)
 */
const MobileNav = ({ section, onClose }) => {
  const location = useLocation();
  const links = section.navLinks;

  const isActive = (href) => location.pathname.startsWith(href);

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
  };

  const menuVariants = {
    hidden: { x: '100%' },
    visible: { x: 0 },
    exit: { x: '100%' },
  };

  const linkVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.3,
        ease: [0.16, 1, 0.3, 1],
      },
    }),
  };

  return (
    <>
      {/* Backdrop */}
      <motion.div
        variants={overlayVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        transition={{ duration: 0.3 }}
        className="fixed inset-0 bg-charcoal/50 backdrop-blur-sm z-40 xl:hidden"
        onClick={onClose}
      />

      {/* Menu Panel */}
      <motion.nav
        variants={menuVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        aria-label={`${section.label} menu`}
        className="fixed top-0 right-0 bottom-0 w-[80%] max-w-sm bg-white z-50 xl:hidden shadow-2xl"
      >
        {/* The panel covers the header's menu button, so it has its own */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-sm text-forest-deep hover:bg-sand-light transition-colors"
          aria-label="Close menu"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="flex flex-col h-full pt-24 pb-8 px-6">
          <p className="flex items-center gap-2.5 px-4 mb-3 text-sm font-semibold text-charcoal-light">
            <span aria-hidden="true" className="w-2 h-2 bg-accent" />
            {section.label}
          </p>

          {/* Navigation Links */}
          <div className="flex-1 space-y-1 overflow-y-auto">
            {links.map((link, index) => (
              <motion.div
                key={link.href}
                custom={index}
                variants={linkVariants}
                initial="hidden"
                animate="visible"
              >
                <Link
                  to={link.href}
                  onClick={onClose}
                  className={`
                    flex items-center justify-between
                    py-4 px-4 rounded-sm
                    font-sans font-medium text-lg
                    transition-colors duration-200
                    ${
                      isActive(link.href)
                        ? 'bg-forest-deep text-white'
                        : 'text-charcoal hover:bg-sand-light'
                    }
                  `}
                >
                  <span>{link.label}</span>
                  <ChevronRight className="w-5 h-5 opacity-50" />
                </Link>
              </motion.div>
            ))}
          </div>

          {/* CTA Button */}
          <motion.div
            custom={links.length}
            variants={linkVariants}
            initial="hidden"
            animate="visible"
            className="pt-6 border-t border-forest-deep/10"
          >
            <Button
              href={section.contactHref}
              variant="primary"
              size="large"
              className="w-full"
              onClick={onClose}
            >
              Get a Quote
            </Button>
          </motion.div>

          {/* Footer Info */}
          <motion.div
            custom={links.length + 1}
            variants={linkVariants}
            initial="hidden"
            animate="visible"
            className="pt-6 text-center text-sm text-charcoal-light"
          >
            <p>{contactInfo.email}</p>
            <p className="mt-1">{contactInfo.location}</p>
          </motion.div>
        </div>
      </motion.nav>
    </>
  );
};

export default MobileNav;
