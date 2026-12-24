import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Mail } from 'lucide-react';
import { sections, sectionOrder, getSwitchHref } from '../../config/sections';
import { contactInfo } from '../../config/navigation';
import { useSection } from '../../hooks/useSection';
import Container from '../ui/Container';
import Button from '../ui/Button';
import MobileNav from './MobileNav';

/**
 * Slim bar above the header on every section page: switches between Sustainability and
 * Tax & Accounting. Its height is part of --header-h (src/styles/globals.css).
 */
const SectionSwitch = ({ currentId, pathname }) => (
  <div className="h-9 bg-forest-deep border-b border-white/10">
    <Container className="h-full flex items-center justify-between gap-4">
      <nav aria-label="Sections" className="flex items-center gap-1 -ml-3">
        {sectionOrder.map((id) => {
          const isCurrent = id === currentId;
          return (
            <Link
              key={id}
              to={getSwitchHref(pathname, id)}
              aria-current={isCurrent ? 'true' : undefined}
              className={`
                px-3 py-1 rounded-sm text-xs sm:text-sm font-semibold whitespace-nowrap
                transition-colors duration-300
                ${isCurrent ? 'bg-sand-light text-forest-deep' : 'text-white/75 hover:text-white hover:bg-white/10'}
              `}
            >
              {sections[id].label}
            </Link>
          );
        })}
      </nav>
      <a
        href={`mailto:${contactInfo.email}`}
        className="hidden sm:inline-flex items-center gap-2 text-xs sm:text-sm text-white/70 hover:text-white transition-colors"
      >
        <Mail className="w-3.5 h-3.5" aria-hidden="true" />
        {contactInfo.email}
      </a>
    </Container>
  </div>
);

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const section = useSection();

  // Handle scroll detection for header style changes
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change, but not on arrival: the menu may already have been tapped
  // open while the page was starting up
  const menuPath = useRef(location.pathname);
  useEffect(() => {
    if (menuPath.current === location.pathname) return;
    menuPath.current = location.pathname;
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const isActive = (href) => location.pathname.startsWith(href);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50"
      >
        {section && <SectionSwitch currentId={section.id} pathname={location.pathname} />}

        <div
          className={`
            transition-all duration-300
            ${isScrolled ? 'bg-forest-deep shadow-lg' : 'bg-white shadow-[0_1px_0_rgb(27_63_43/0.1)]'}
          `}
        >
          <Container>
            <nav className="flex items-center justify-between h-[72px] md:h-[80px]">
              {/* Logo: goes to the section's home (the choice page has no section) */}
              <Link
                to={section ? section.home : '/'}
                className="flex items-center gap-3 group"
              >
                <img
                  src={isScrolled ? "/assets/images/logo-white.png" : "/assets/images/logo-green.png"}
                  width="189"
                  height="160"
                  alt="Rebalance Impact"
                  className="h-10 w-auto rounded-md transition-transform duration-300 group-hover:scale-105"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = isScrolled
                      ? 'https://placehold.co/40x40/FFFFFF/334C33?text=R'
                      : 'https://placehold.co/40x40/334C33/FFFFFF?text=R';
                  }}
                />
                <span
                  className={`
                    text-xl md:text-2xl font-display font-normal
                    transition-colors duration-300
                    ${isScrolled ? 'text-white' : 'text-forest-deep'}
                  `}
                >
                  Rebalance Impact
                </span>
              </Link>

              {section && (
                <>
                  {/* Desktop Navigation */}
                  <div className="hidden xl:flex items-center gap-6 2xl:gap-8">
                    {section.navLinks.map((link) => (
                      <Link
                        key={link.href}
                        to={link.href}
                        className={`
                          relative font-sans font-medium text-base whitespace-nowrap
                          transition-colors duration-300
                          ${isScrolled ? 'hover:text-sand-light' : 'hover:text-forest'}
                          ${
                            isActive(link.href)
                              ? isScrolled ? 'text-sand-light' : 'text-forest'
                              : isScrolled ? 'text-white/90' : 'text-charcoal'
                          }
                        `}
                      >
                        {link.label}
                        {/* Active indicator */}
                        {isActive(link.href) && (
                          <motion.span
                            layoutId="activeNav"
                            className={`absolute -bottom-1 left-0 right-0 h-0.5 ${isScrolled ? 'bg-accent-soft' : 'bg-accent'}`}
                          />
                        )}
                      </Link>
                    ))}
                    <Button
                      href={section.contactHref}
                      variant="primary"
                      size="small"
                    >
                      Get a Quote
                    </Button>
                  </div>

                  {/* Mobile Menu Toggle */}
                  <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className={`xl:hidden p-2 -mr-2 transition-colors ${isScrolled ? 'text-white hover:text-sand-light' : 'text-forest-deep hover:text-forest'}`}
                    aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                  >
                    {isMobileMenuOpen ? (
                      <X className="w-6 h-6" />
                    ) : (
                      <Menu className="w-6 h-6" />
                    )}
                  </button>
                </>
              )}
            </nav>
          </Container>
        </div>
      </motion.header>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {section && isMobileMenuOpen && (
          <MobileNav
            section={section}
            onClose={() => setIsMobileMenuOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
