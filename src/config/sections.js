// The site's two sections. Every page belongs to one by its address (see getSectionId):
// /tax-accounting/... is Tax & Accounting, / is the choice page between the two,
// and every other page is Sustainability. Menus, the section switch, breadcrumbs,
// Get a Quote links and the contact form all follow the section.

export const sections = {
  sustainability: {
    id: 'sustainability',
    label: 'Sustainability',
    home: '/sustainability/',
    contactHref: '/sustainability/#contact-and-quote',
    navLinks: [
      { label: 'Core Services', href: '/esg-services/' },
      { label: 'Data Solutions', href: '/data-kpis/' },
      { label: 'RebalanceReporting', href: '/rebalance-reporting/' },
      { label: 'New to ESG?', href: '/new-to-esg-reporting/' },
      { label: 'Industry Insights', href: '/news-media/' },
      { label: 'About Us', href: '/about-us/' },
    ],
    footerLinks: [
      { label: 'Core Services', href: '/esg-services/' },
      { label: 'Data Solutions', href: '/data-kpis/' },
      { label: 'RebalanceReporting', href: '/rebalance-reporting/' },
      { label: 'New to ESG?', href: '/new-to-esg-reporting/' },
      { label: 'Industry Insights', href: '/news-media/' },
    ],
    // Contact form: the topic it starts on, and its message prompt
    contactTopic: 'Sustainability',
    messagePlaceholder: 'Tell us a little about your organisation and what you need help with.',
  },
  taxAccounting: {
    id: 'taxAccounting',
    label: 'Tax & Accounting',
    home: '/tax-accounting/',
    contactHref: '/tax-accounting/#contact-and-quote',
    navLinks: [
      { label: 'Services', href: '/tax-accounting/services/' },
      { label: 'Data Solutions', href: '/tax-accounting/data-solutions/' },
      { label: 'About Us', href: '/tax-accounting/about-us/' },
    ],
    footerLinks: [
      // One Services page with a toggle (?for=individuals); #choose-your-path is the toggle
      { label: 'Business Services', href: '/tax-accounting/services/?for=business#business-services' },
      { label: 'Fractional CFO', href: '/tax-accounting/services/?for=business#fractional-cfo' },
      { label: 'Freelancers & Individuals', href: '/tax-accounting/services/?for=individuals#choose-your-path' },
      { label: 'Accounting & Tax Basics', href: '/tax-accounting/services/#accounting-and-tax' },
      { label: 'Data Solutions', href: '/tax-accounting/data-solutions/' },
    ],
    contactTopic: 'Tax & Accounting',
    messagePlaceholder: 'Tell us a little about your business or tax situation, and what you need help with.',
  },
};

// Order of the section switch and the choice page
export const sectionOrder = ['sustainability', 'taxAccounting'];

// Topics a visitor can pick in the contact form
export const contactTopics = ['Sustainability', 'Tax & Accounting', 'Both'];

// Pages shown in both sections: the same page at two addresses, [Sustainability, Tax & Accounting].
// The Sustainability address is the original, so the twin points search engines to it.
const twinPages = [
  ['/data-kpis/', '/tax-accounting/data-solutions/'],
  ['/about-us/', '/tax-accounting/about-us/'],
];

const withSlash = (path) => (path.endsWith('/') ? path : `${path}/`);

/** The section a page belongs to, or null for the choice page. */
export const getSectionId = (pathname) => {
  if (pathname === '/' || pathname === '') return null;
  return pathname.startsWith('/tax-accounting') ? 'taxAccounting' : 'sustainability';
};

/**
 * Where the section switch goes from this page: the same page in the other section when it
 * has a twin, otherwise the other section's home. The current section's own tab goes home.
 */
export const getSwitchHref = (pathname, targetId) => {
  if (getSectionId(pathname) === targetId) return sections[targetId].home;
  const pair = twinPages.find((twin) => twin.includes(withSlash(pathname)));
  if (pair) return targetId === 'taxAccounting' ? pair[1] : pair[0];
  return sections[targetId].home;
};

/** The original address of a page, for its canonical link (twins point to the Sustainability one). */
export const getCanonicalPath = (pathname) => {
  const pair = twinPages.find((twin) => twin[1] === withSlash(pathname));
  return pair ? pair[0] : withSlash(pathname);
};
