// Tax & Accounting section content (South Africa: SARS and CIPC), for the pages in
// src/pages/tax-accounting/. Figures that change yearly (thresholds, rates) are left out on purpose.
// CHECK EACH YEAR: the months in individualKeyDates. SARS sets the exact filing-season dates every year.
import { Building2, Briefcase, User, Laptop, Store, Wallet } from 'lucide-react';

const IMAGES = '/assets/images/tax-accounting';

// ---------------------------------------------------------------------------
// Home (/tax-accounting/)

export const taxHeroSlides = [
  {
    title: 'Accounting and Tax, Handled',
    subtitle: 'Chartered Accountants and licensed tax practitioners keeping your books, financial statements and SARS returns accurate and on time, so you can focus on running your business.',
    ctaText: 'Get a Quote',
    ctaHref: '/tax-accounting/#contact-and-quote',
  },
  {
    title: 'Know Your Numbers',
    subtitle: 'Monthly management accounts and live dashboards show how your business is really doing, from margins to cash flow.',
    ctaText: 'See Business Insights',
    ctaHref: '/tax-accounting/data-solutions/',
  },
  {
    title: 'Tax Season Without the Stress',
    subtitle: 'From provisional tax to your annual return, we help freelancers and individuals file correctly, claim what they are entitled to and meet every SARS deadline.',
    ctaText: 'Getting Your Tax Right',
    ctaHref: '/tax-accounting/freelancers-individuals/#getting-your-tax-right',
  },
];

export const businessInsightsFeature = {
  badge: 'Business Insights',
  title: 'See your business at a glance',
  lead: 'Live dashboards built from your own accounting data.',
  text: 'Revenue, expenses, profit and cash in one place, updated as your books are. Spot trends early, see which clients and costs drive your results, and make decisions with confidence.',
  highlights: [
    'Revenue, expenses and profit at a glance',
    'Click a month, client or expense to drill in',
    'Cash, debtors and ageing in one view',
    'Set up and explained by our team',
  ],
  ctaText: 'Try the Live Demo',
  ctaHref: '/tax-accounting/data-solutions/#dashboard',
  image: {
    src: `${IMAGES}/business-dashboard.jpg`,
    alt: 'Business Insights dashboard demo with revenue, expenses, profit and cash for an example business',
  },
};

export const taxValueProps = [
  {
    number: '01',
    title: 'Chartered Accountants & Licensed Tax Practitioners',
    description: 'Qualified professionals prepare and review your accounts and returns, and stand behind the work when SARS has questions.',
  },
  {
    number: '02',
    title: 'On Time, Every Time',
    description: 'We track every SARS and CIPC deadline for you, from monthly payroll submissions to annual returns, so nothing slips through the cracks.',
  },
  {
    number: '03',
    title: 'Clear Numbers',
    description: 'Plain-language reports and dashboards that show how your business is doing, not just what you owe.',
  },
];

export const whoWeHelp = [
  {
    title: 'Small & Medium Businesses',
    description: 'Bookkeeping, financial statements, company tax, VAT, payroll and company secretarial work, handled by one team.',
    icon: Building2,
    href: '/tax-accounting/business-services/',
  },
  {
    title: 'Freelancers & Sole Proprietors',
    description: 'Provisional tax, expenses and your annual return, sorted, with simple record-keeping that keeps you ready for SARS.',
    icon: Briefcase,
    href: '/tax-accounting/freelancers-individuals/',
  },
  {
    title: 'Individuals',
    description: 'Personal tax returns, rental and investment income, and help when SARS sends a query or verification request.',
    icon: User,
    href: '/tax-accounting/freelancers-individuals/#what-we-take-care-of',
  },
];

// ---------------------------------------------------------------------------
// Business Services (/tax-accounting/business-services/)

export const businessServices = [
  {
    id: 1,
    title: 'Accounting & Financial Statements',
    description: 'Accurate, up-to-date books are the foundation of everything else. We keep your records in order every month and turn them into statements you, your bank and SARS can rely on.',
    features: [
      'Monthly bookkeeping and bank reconciliations',
      'Management accounts with plain-language commentary',
      'Annual financial statements (IFRS for SMEs)',
      'Independent reviews',
    ],
    image: `${IMAGES}/accounting.jpg`,
  },
  {
    id: 2,
    title: 'Tax Compliance & Planning',
    description: 'We prepare and submit your business tax returns, keep you registered for the right taxes and plan ahead, so there are no surprises when tax is due.',
    features: [
      'Company income tax (ITR14) and provisional tax (IRP6)',
      'VAT registration and VAT201 returns',
      'Tax planning and tax compliance status (TCS) PINs',
      'SARS verifications, audits, objections and appeals',
    ],
    image: `${IMAGES}/tax-compliance.jpg`,
  },
  {
    id: 3,
    title: 'Payroll & Company Secretarial',
    description: 'Pay your people correctly and on time, and keep your company in good standing with SARS and CIPC.',
    features: [
      'Monthly payroll, payslips and EMP201 submissions (PAYE, UIF and SDL)',
      'EMP501 reconciliations and IRP5 certificates',
      'Company registrations and CIPC annual returns',
      'Beneficial ownership filings, and director and share changes',
    ],
    image: `${IMAGES}/payroll-secretarial.jpg`,
  },
  {
    id: 4,
    title: 'Business Advisory',
    description: 'Numbers are only useful if they help you decide. We help you plan, track and improve how your business performs.',
    features: [
      'Budgets and cash-flow forecasting',
      'Dashboards and KPI tracking with Business Insights',
      'Cloud accounting set-up and training',
      'Financial controls and standard operating procedures',
    ],
    image: `${IMAGES}/advisory.jpg`,
  },
];

export const businessProcess = [
  { step: 1, title: 'Discovery', description: 'Understanding your business, what you need and where things stand with SARS and CIPC.' },
  { step: 2, title: 'Onboarding', description: 'Setting up your records, accounting system and SARS and CIPC profiles.' },
  { step: 3, title: 'Monthly Support', description: 'Bookkeeping, payroll and returns done on schedule, with reports you can act on.' },
  { step: 4, title: 'Year-End', description: 'Financial statements, tax returns and planning for the year ahead.' },
];

export const businessDifference = [
  'Chartered Accountants and licensed tax practitioners on every file',
  'Every SARS and CIPC deadline tracked for you',
  'Plain-language reporting, not jargon',
  'One team for accounting, tax, payroll and company secretarial work',
  'Live dashboards that turn your books into decisions',
  'Long-term partnership as your business grows',
];

// "Getting your tax right" for businesses
export const businessTaxGuide = {
  title: 'Tax compliance for your business, simplified',
  intro: 'For a business, getting tax right comes down to three things: being registered for the right taxes, keeping proper records, and filing and paying on time.',
  pillars: [
    {
      title: 'Register',
      icon: 'ClipboardCheck',
      description: 'Make sure your business is registered with SARS and CIPC for everything that applies to it.',
      examples: [
        'Income tax for your company',
        'VAT, once your sales pass the compulsory threshold',
        'PAYE, UIF and SDL as an employer',
        'CIPC company registration and details',
      ],
    },
    {
      title: 'Keep Records',
      icon: 'FolderOpen',
      description: 'Good records support every return and make SARS queries quick to answer.',
      examples: [
        'Invoices and receipts',
        'Bank statements and contracts',
        'Payroll records',
        'Kept for at least five years',
      ],
    },
    {
      title: 'File & Pay',
      icon: 'CalendarCheck',
      description: 'Each tax has its own return and timing, and missing one brings penalties and interest.',
      examples: [
        'Company income tax (ITR14), yearly',
        'Provisional tax (IRP6), twice a year',
        'VAT201, usually every two months',
        'EMP201 monthly, EMP501 twice a year',
        'CIPC annual return, yearly',
      ],
    },
  ],
  whyItMatters: [
    { title: 'Avoid penalties and interest', description: 'Late returns and payments attract penalties and interest that quickly add up.' },
    { title: 'Access to finance', description: 'Banks and investors ask for up-to-date financial statements and proof of tax compliance.' },
    { title: 'Tenders and contracts', description: 'Many clients and government tenders require a valid tax compliance status.' },
    { title: 'Better decisions', description: 'Accurate books show you what is really working in your business.' },
  ],
  faqs: [
    {
      question: 'When does my business need to register for VAT?',
      answer: "Registration is compulsory once your taxable sales exceed the VAT registration threshold in any 12-month period, or are expected to. You can also register voluntarily once you meet SARS's lower minimum, which can help if most of your clients are VAT vendors. SARS reviews these limits from time to time, so we confirm the current ones with you before you register.",
    },
    {
      question: 'Does my company need an audit or an independent review?',
      answer: "It depends on your company's public interest score, whether its financial statements are prepared internally or independently, and its Memorandum of Incorporation. Many owner-managed companies qualify for an independent review instead of a full audit. We work out which applies and arrange it.",
    },
    {
      question: 'What records do I need to keep, and for how long?',
      answer: 'Keep invoices, receipts, bank statements, contracts, payroll records and the working papers behind each return. SARS generally requires records to be kept for five years from the date a return is submitted, and the Companies Act requires companies to keep many records for seven years.',
    },
    {
      question: 'What happens if I miss a SARS deadline?',
      answer: 'SARS can charge penalties for late returns and late payments, plus interest on tax paid late. The sooner a missed return is filed, the better. We help you catch up and, where there is good reason, ask SARS to waive penalties.',
    },
    {
      question: 'What is a tax compliance status (TCS) PIN?',
      answer: 'A TCS PIN lets others, such as clients, banks or tender bodies, confirm on SARS eFiling that your tax affairs are in order. It is requested on eFiling and only shows as compliant when your returns and payments are up to date.',
    },
  ],
};

// ---------------------------------------------------------------------------
// Freelancers & Individuals (/tax-accounting/freelancers-individuals/)

export const whoItsFor = [
  {
    title: 'Freelancers & Contractors',
    description: 'Designers, developers, consultants, creatives and other independent professionals invoicing their own clients.',
    icon: Laptop,
  },
  {
    title: 'Sole Proprietors',
    description: 'Owners of small businesses trading in their own name, from trades and services to online shops.',
    icon: Store,
  },
  {
    title: 'Salaried People with Extra Income',
    description: 'Employees who also earn rental income, investment income or money from a side business.',
    icon: Wallet,
  },
];

export const individualServices = [
  'Income tax returns (ITR12), prepared, checked and submitted',
  'Provisional tax (IRP6) estimates and payments',
  'SARS registration and eFiling set-up',
  'Record-keeping and claimable expenses',
  'Rental and investment income, including capital gains',
  'SARS queries, verifications and objections',
  'Simple bookkeeping for your business income',
];

export const individualProcess = [
  { step: 1, title: 'Send Your Documents', description: "Upload your IRP5s, invoices, statements and receipts, using the checklist we send you." },
  { step: 2, title: 'We Prepare and Check', description: 'We prepare your return, check every figure and flag anything you could still claim.' },
  { step: 3, title: 'You Approve', description: 'We take you through the return in plain language before anything is submitted.' },
  { step: 4, title: 'We Submit and Follow Up', description: "We file on eFiling, check SARS's assessment and handle any follow-up queries." },
];

// "Getting your tax right" for freelancers and individuals
export const individualTaxGuide = {
  title: 'Your tax, step by step',
  intro: "Whether you freelance full-time or earn a little extra on the side, getting tax right means being registered, keeping your records and filing and paying on time.",
  pillars: [
    {
      title: 'Register',
      icon: 'ClipboardCheck',
      description: 'Make sure SARS knows about you and all of your income.',
      examples: [
        'A SARS tax number and eFiling profile',
        'Provisional taxpayer registration if tax is not deducted from some of your income',
        'Up-to-date personal and banking details',
      ],
    },
    {
      title: 'Keep Records',
      icon: 'FolderOpen',
      description: 'Records back up every deduction and answer SARS queries quickly.',
      examples: [
        'Invoices and receipts',
        'A travel logbook if you claim business travel',
        'Medical, retirement annuity and other tax certificates',
        'Bank statements, kept for at least five years',
      ],
    },
    {
      title: 'File & Pay',
      icon: 'CalendarCheck',
      description: 'File your return once a year and make your provisional payments on time.',
      examples: [
        'Income tax return (ITR12), once a year',
        'Provisional tax (IRP6), twice a year',
        'An optional top-up payment to limit interest',
      ],
    },
  ],
  faqs: [
    {
      question: 'Do I need to pay provisional tax?',
      answer: "If you earn income that doesn't have tax deducted from it, such as freelance fees, business profits or rental income, you are generally a provisional taxpayer and make two provisional payments a year. There are exceptions for some people with small amounts of other income. We check where you stand and work out what to pay.",
    },
    {
      question: 'Should I trade as a sole proprietor or a company?',
      answer: 'A sole proprietor is simple to run and is taxed on business profits as part of their personal income. A company is a separate legal and tax entity with its own returns and costs, and can suit a growing business. The right choice depends on your income, plans and risk, and we can compare both for you.',
    },
    {
      question: 'Can I claim for working from home?',
      answer: 'Only under strict conditions. The space must be used regularly and exclusively for your work and be specifically equipped for it, and salaried employees must also do most of their work from there. We check whether you qualify and what you can claim.',
    },
    {
      question: 'What records should I keep, and for how long?',
      answer: 'Keep invoices, receipts, bank statements, tax certificates (such as your IRP5, medical aid and retirement annuity certificates) and a logbook if you claim business travel. SARS generally requires records to be kept for five years from the date you submit your return.',
    },
    {
      question: "What if I've missed a deadline or have outstanding returns?",
      answer: "Don't wait: penalties and interest grow over time. We help you file outstanding returns, arrange a payment plan with SARS where needed and, where there is good reason, ask SARS to waive penalties.",
    },
  ],
};

// Key dates in a tax year (1 March to the end of February) for individuals.
// CHECK EACH YEAR: SARS announces the exact filing-season dates every year.
export const individualKeyDates = [
  { month: 'July', title: 'Filing season opens', description: 'SARS opens filing season and sends some taxpayers an auto-assessment. Check it carefully before accepting it.' },
  { month: 'End of August', title: 'First provisional payment', description: 'Your first provisional tax payment (IRP6) for the current tax year.' },
  { month: 'End of September', title: 'Optional top-up payment', description: 'A voluntary third provisional payment for the tax year that ended in February, to limit interest.' },
  { month: 'October', title: 'Most non-provisional taxpayers file', description: 'The filing deadline for most people who are not provisional taxpayers.' },
  { month: 'January', title: 'Provisional taxpayers file', description: 'The filing deadline for provisional taxpayers.' },
  { month: 'End of February', title: 'Second provisional payment', description: 'Your second provisional payment, at the end of the tax year.' },
];
