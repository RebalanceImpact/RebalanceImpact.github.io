import { Link } from 'react-router-dom';
import { Mail, MapPin, Linkedin } from 'lucide-react';
import { motion } from 'framer-motion';
import { contactInfo, socialLinks } from '../../config/navigation';
import { sections, sectionOrder } from '../../config/sections';
import { useSection } from '../../hooks/useSection';
import Container from '../ui/Container';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  // About Us and Contact stay in the section on screen (Sustainability on the choice page)
  const section = useSection();
  const current = section || sections.sustainability;
  const companyLinks = [
    { label: 'About Us', href: current.id === 'taxAccounting' ? '/tax-accounting/about-us/' : '/about-us/' },
    { label: 'Contact', href: current.contactHref },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <footer className="bg-forest-deep text-white">
      {/* Main Footer Content */}
      <Container className="py-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10"
        >
          {/* Brand Column */}
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <Link to={section ? section.home : '/'} className="flex items-center gap-3 mb-6">
              <img
                src="/assets/images/logo-white.png"
                width="189"
                height="160"
                alt="Rebalance Impact"
                className="h-10 w-auto"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://placehold.co/40x40/FFFFFF/334C33?text=R';
                }}
              />
              <span className="text-xl font-display">Rebalance Impact</span>
            </Link>
            <p className="text-sand-light/80 text-sm leading-relaxed">
              Helping people and businesses find a better balance, from their sustainability to
              their finances, and make an impact they can measure.
            </p>
          </motion.div>

          {/* One column per section */}
          {sectionOrder.map((id) => (
            <motion.div key={id} variants={itemVariants}>
              <h4 className="font-sans font-semibold text-lg mb-4">
                <Link to={sections[id].home} className="hover:text-sand-light transition-colors">
                  {sections[id].label}
                </Link>
              </h4>
              <ul className="space-y-3">
                {sections[id].footerLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="text-sand-light/80 hover:text-white transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* Company & Contact Column */}
          <motion.div variants={itemVariants}>
            <h4 className="font-sans font-semibold text-lg mb-4">Company</h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sand-light/80 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h4 className="font-sans font-semibold text-lg mb-4 mt-8">Contact</h4>
            <ul className="space-y-4">
              <li>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="flex items-center gap-3 text-sand-light/80 hover:text-white transition-colors text-sm"
                >
                  <Mail className="w-5 h-5 text-accent-soft" aria-hidden="true" />
                  {contactInfo.email}
                </a>
              </li>
              <li className="flex items-center gap-3 text-sand-light/80 text-sm">
                <MapPin className="w-5 h-5 text-accent-soft" aria-hidden="true" />
                {contactInfo.location}
              </li>
            </ul>

            {/* Social Links */}
            <div className="mt-8">
              <h4 className="font-sans font-semibold text-lg mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a
                  href={socialLinks.find(s => s.label === 'LinkedIn')?.href || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex p-2 border border-white/20 rounded-sm hover:bg-white/10 hover:border-white/40 transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </Container>

      {/* The name, large and faint, across the foot of the page */}
      <div aria-hidden="true" className="overflow-hidden select-none pointer-events-none">
        <Container>
          <p className="font-display whitespace-nowrap leading-[0.8] tracking-tight text-[11.5vw] xl:text-[9.5rem] text-white/[0.07] translate-y-[0.12em]">
            Rebalance Impact
          </p>
        </Container>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <Container className="py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-sand-light/60">
            {/* The prerendered year is the build year; let React update it without a hydration error */}
            <p suppressHydrationWarning>© {currentYear} Rebalance Impact. All rights reserved.</p>
            <p>
              Digital Wizardry by{' '}
              <a
                href="https://www.4whatdigital.com/"
                target="_blank"
                rel="noopener"
                className="hover:text-white transition-colors"
              >
                4What Digital
              </a>
            </p>
          </div>
        </Container>
      </div>
    </footer>
  );
};

export default Footer;
