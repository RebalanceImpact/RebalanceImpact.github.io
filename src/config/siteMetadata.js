export const siteMetadata = {
  siteName: 'Rebalance Impact',
  siteUrl: 'https://www.rebalanceimpact.com',
  defaultTitle: 'Rebalance Impact | Sustainability, Tax & Accounting',
  defaultDescription: 'Sustainability reporting, data and strategy, and accounting, tax and CFO services, from Chartered Accountants and Environmental Scientists in South Africa.',
  defaultOgImage: '/og-image.jpg',
  defaultOgImageAlt: 'The Rebalance Impact logo across two halves, Sustainability and Tax & Accounting',
  twitterHandle: '@rebalanceimpact',
};

// What Google shows for each page. It cuts titles off at about 60 characters and descriptions at
// about 155, so say what the page offers first, in the words people search with.
export const pageMetadata = {
  // The choice page at /
  choice: {
    title: siteMetadata.defaultTitle,
    description: siteMetadata.defaultDescription,
  },
  // Sustainability home (/sustainability/)
  home: {
    title: 'Sustainability Consulting & ESG Reporting | Rebalance Impact',
    description: 'Sustainability reporting, ESG data and climate risk strategy from Chartered Accountants and Environmental Scientists in South Africa.',
  },
  about: {
    title: 'About Us | Rebalance Impact',
    description: 'Meet our team of Chartered Accountants and Environmental Scientists, working on sustainability reporting, climate risk and data.',
  },
  esgServices: {
    title: 'ESG & Sustainability Services | Rebalance Impact',
    description: 'Sustainability reporting, data management and strategic advice from Chartered Accountants and Environmental Scientists, for businesses across industries.',
  },
  newToEsg: {
    title: 'ESG Reporting for Beginners | Rebalance Impact',
    description: 'New to ESG reporting? Learn what environmental, social and governance reporting covers, why it matters and how it fits with your financial strategy.',
  },
  dataKpis: {
    title: 'ESG & Business Data Dashboards | Rebalance Impact',
    description: 'Data collection, analytics, dashboards and automation for financial and non-financial data, from Rebalance Impact.',
  },
  newsMedia: {
    title: 'Sustainability Reporting News & Insights | Rebalance Impact',
    description: 'Articles on sustainability reporting and regulation, and selected news from South Africa and around the world.',
  },
  // Tax & Accounting section
  taxHome: {
    title: 'Accounting & Tax Firm in South Africa | Rebalance Impact',
    description: 'Accounting, tax and CFO support for South African businesses, freelancers and individuals, from Chartered Accountants and registered tax practitioners.',
  },
  // About Us on Tax & Accounting (/tax-accounting/about-us/), written for that section
  taxAbout: {
    title: 'About Us | Tax & Accounting | Rebalance Impact',
    description: 'Meet our Chartered Accountants, registered tax practitioners and data analysts, who work with South African businesses, freelancers and individuals.',
  },
  // Tax & Accounting Services (/tax-accounting/services/): accounting and tax side by side, then
  // links to the pages for businesses and for freelancers and individuals
  taxServices: {
    title: 'Accounting & Tax Services in South Africa | Rebalance Impact',
    description: 'How accounting and tax fit together, and how we help South African businesses and individuals get both right, from monthly books to the annual return.',
  },
  taxBusinesses: {
    title: 'Business Tax & Fractional CFO South Africa | Rebalance Impact',
    description: 'Tax and compliance, structuring and advisory, and accounting and fractional CFO services for growing South African businesses.',
  },
  taxFreelancers: {
    title: 'Freelancer & Personal Tax in South Africa | Rebalance Impact',
    description: 'Personal tax returns, provisional tax and SARS queries for South African freelancers, sole proprietors and people who earn more than a salary.',
  },
  rebalanceReporting: {
    title: 'RebalanceReporting | Integrated, Annual & Impact Reports',
    description: 'Integrated, annual, sustainability and impact reports, drafted in your voice with RebalanceReporting and guided by our experts on GRI, ISSB, CSRD and more.',
  },
};
