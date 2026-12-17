// Tax & Accounting section content (South Africa: SARS and CIPC), for the pages in
// src/pages/tax-accounting/. Figures that change yearly (thresholds, rates) are left out on purpose.
// CHECK EACH YEAR: the months in individualKeyDates. SARS sets the exact filing-season dates every year.
import { Building2, Briefcase, User } from 'lucide-react';

const IMAGES = '/assets/images/tax-accounting';

// The Services page: the essentials both audiences share, then a toggle between them.
// /tax-accounting/services/?for=individuals opens on freelancers and individuals.
export const SERVICES_PATH = '/tax-accounting/services/';
export const AUDIENCE_PARAM = 'for';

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
    ctaHref: `${SERVICES_PATH}?${AUDIENCE_PARAM}=individuals#getting-your-tax-right`,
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
    title: 'A Partner to Build With',
    description: 'Plain-language numbers and honest advice that help you decide what comes next, not just what you owe.',
  },
];

export const whoWeHelp = [
  {
    title: 'Small & Medium Businesses',
    description: 'Bookkeeping, financial statements, company tax, VAT, payroll and company secretarial work, handled by one team that helps you plan ahead.',
    icon: Building2,
    href: SERVICES_PATH,
  },
  {
    title: 'Freelancers & Sole Proprietors',
    description: 'Provisional tax, expenses and your annual return, sorted, with simple habits that keep your business and personal money apart.',
    icon: Briefcase,
    href: `${SERVICES_PATH}?${AUDIENCE_PARAM}=individuals`,
  },
  {
    title: 'Individuals',
    description: 'Personal tax returns, rental and investment income, and help when SARS sends a query or verification request.',
    icon: User,
    href: `${SERVICES_PATH}?${AUDIENCE_PARAM}=individuals`,
  },
];

// ---------------------------------------------------------------------------
// Services (/tax-accounting/services/): shared sections first

// "Getting your tax right": the essentials for everyone. Icons are lucide names (TaxEssentials.jsx).
export const taxEssentials = {
  label: 'Getting your tax right',
  title: 'The essentials, whether you run a business or work for yourself',
  intro: 'However you earn, the same foundations keep you in control of your money and on good terms with SARS.',
  items: [
    {
      title: 'Keep your money separate',
      icon: 'ArrowLeftRight',
      description: 'Business income and personal money in separate accounts, so you always know what belongs to the business, what is yours and what SARS will need.',
      examples: [
        'A dedicated account for business income and costs',
        'A regular amount paid to yourself',
        'Tax set aside as you earn',
      ],
    },
    {
      title: 'Register for the right taxes',
      icon: 'ClipboardCheck',
      description: 'Make sure SARS, and CIPC for companies, knows about everything that applies to you.',
      examples: [
        'Income tax, and provisional tax if tax is not deducted from all your income',
        'VAT once your sales pass the compulsory threshold',
        'PAYE, UIF and SDL when you employ people',
        'CIPC registration and annual returns for companies',
      ],
    },
    {
      title: 'Keep proper records',
      icon: 'FolderOpen',
      description: 'Good records back up every return and deduction, and make SARS queries quick to answer.',
      examples: [
        'Invoices, receipts and bank statements',
        'Contracts, tax certificates and payroll records',
        'A logbook if you claim business travel',
        'Kept for at least five years',
      ],
    },
    {
      title: 'File and pay on time',
      icon: 'CalendarCheck',
      description: 'Each tax has its own return and timing, and late ones bring penalties and interest.',
      examples: [
        'Income tax returns once a year',
        'Provisional tax twice a year',
        'VAT, payroll and CIPC returns on their own cycles',
        'Every deadline tracked for you',
      ],
    },
  ],
  whyItMatters: [
    { title: 'No penalties or interest', description: 'Late returns and payments attract penalties and interest that quickly add up.' },
    { title: 'Access to finance', description: 'Banks and investors ask for up-to-date financial statements and proof of tax compliance.' },
    { title: 'Contracts and tenders', description: 'Many clients and government tenders require a valid tax compliance status.' },
    { title: 'Better decisions', description: 'Accurate numbers show you what is really working, and what to change.' },
  ],
};

// Strategy and decision-making: a partner, not just a service
export const partnerApproach = {
  label: 'More than compliance',
  title: 'A partner to build with',
  intro: 'Compliance is where we start, not where we stop. We stay close to your numbers through the year, so decisions about pricing, hiring, cash and growth are made with the facts in front of you.',
  points: [
    { title: 'Know where you stand', icon: 'TrendingUp', description: 'Regular numbers in plain language, and dashboards that show what is driving your results.' },
    { title: 'Plan before you decide', icon: 'Compass', description: 'Budgets, cash-flow forecasts and what-if scenarios for big moves: a new hire, a price change, a major purchase.' },
    { title: 'Tax planned, not just filed', icon: 'Lightbulb', description: 'We look ahead before year-end, so you structure, time and claim things the right way.' },
    { title: 'One team as you grow', icon: 'Handshake', description: 'From your first invoice to your first employees and beyond, with people who know your story.' },
  ],
  quote: "We don't just file your returns. We help you understand your numbers and decide what's next.",
};

// The toggle
export const audiences = {
  business: {
    label: 'For Businesses',
    description: 'Companies and growing teams that want their books, tax, payroll and CIPC handled, and a partner for the bigger decisions.',
    icon: Building2,
  },
  individuals: {
    label: 'For Freelancers & Individuals',
    description: 'People who work for themselves, trade in their own name or earn more than a salary, and want their tax simple and on time.',
    icon: Briefcase,
  },
};
export const audienceOrder = ['business', 'individuals'];
export const defaultAudience = 'business';

// ---------------------------------------------------------------------------
// Services: for businesses

export const businessServices = [
  {
    title: 'Accounting & Financial Statements',
    icon: 'BookOpen',
    description: 'Accurate, up-to-date books are the foundation for everything else. We keep your records in order every month and turn them into statements you, your bank and SARS can rely on.',
    features: [
      'Monthly bookkeeping and bank reconciliations',
      'Management accounts with plain-language commentary',
      'Annual financial statements (IFRS for SMEs)',
      'Independent reviews',
    ],
  },
  {
    title: 'Tax Compliance & Planning',
    icon: 'Receipt',
    description: 'We prepare and submit your business tax returns, keep you registered for the right taxes and plan ahead, so tax is never a surprise.',
    features: [
      'Company income tax (ITR14) and provisional tax (IRP6)',
      'VAT registration and VAT201 returns',
      'Tax planning and tax compliance status (TCS) PINs',
      'SARS verifications, audits, objections and appeals',
    ],
  },
  {
    title: 'Payroll & Company Secretarial',
    icon: 'Users',
    description: 'Pay your people correctly and on time, and keep your company in good standing with SARS and CIPC.',
    features: [
      'Monthly payroll, payslips and EMP201 submissions (PAYE, UIF and SDL)',
      'EMP501 reconciliations and IRP5 certificates',
      'Company registrations and CIPC annual returns',
      'Beneficial ownership filings, and director and share changes',
    ],
  },
  {
    title: 'Strategy & Decision Support',
    icon: 'Compass',
    description: "Numbers are only useful if they help you decide. We work through the big questions with you, test the options and track whether they're paying off.",
    features: [
      'Budgets, cash-flow forecasts and scenario planning',
      'Pricing, hiring and investment decisions, worked through with you',
      'Dashboards and KPI tracking with Business Insights',
      'Cloud accounting set-up, controls and procedures',
    ],
  },
];

export const businessProcess = [
  { step: 1, title: 'Get to Know You', description: 'Your business, your goals, and where things stand with SARS and CIPC.' },
  { step: 2, title: 'Set Up', description: 'Your records, cloud accounting, and SARS and CIPC profiles, organised and up to date.' },
  { step: 3, title: 'Monthly Partnership', description: 'Books, payroll and returns done on schedule, and regular time with you on your numbers and decisions.' },
  { step: 4, title: 'Year-End & Planning', description: 'Financial statements and tax returns, and a plan for the year ahead.' },
];

export const businessFaqs = [
  {
    question: 'Do you only handle compliance, or can you help us plan?',
    answer: 'Both. Compliance keeps you on the right side of SARS and CIPC, but the real value is in what your numbers tell you. We meet with you regularly to look at results, cash and upcoming decisions, and help you plan with budgets, forecasts and scenarios.',
  },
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
];

// ---------------------------------------------------------------------------
// Services: for freelancers and individuals

// Owning your money: keeping work income and personal money apart
export const ownYourMoney = {
  label: 'Your work, your money',
  title: 'Own your work, and the money it earns',
  intro: 'When you work for yourself, every payment is yours to manage. We help you keep business and personal money apart, put aside what SARS will need and pay yourself with confidence.',
  points: [
    { title: 'A home for your business income', description: 'One account for client payments and work costs, separate from your personal spending.' },
    { title: 'Tax put aside as you go', description: 'A share of every payment set aside, so provisional tax is never a shock.' },
    { title: 'Pay yourself on purpose', description: 'A regular amount you can plan your life around, with the rest kept for your work.' },
    { title: 'Know what you have really earned', description: 'Simple monthly numbers that show your income, your costs and what is truly yours.' },
  ],
  // The diagram beside the points (MoneyFlow.jsx). Icons are lucide names.
  flow: {
    source: { title: 'Client payments', text: 'land in your business account' },
    splits: [
      { title: 'Set aside for tax', text: 'Ready for provisional tax', icon: 'Landmark' },
      { title: 'Work costs', text: 'Tools, travel, software', icon: 'Receipt' },
      { title: 'Pay yourself', text: 'A regular amount', icon: 'Wallet' },
    ],
    result: { title: 'Your personal account', text: 'Yours to spend, save and plan around' },
  },
};

export const whoItsFor = [
  {
    title: 'Freelancers & Contractors',
    description: 'Designers, developers, consultants, creatives and other independent professionals invoicing their own clients.',
    icon: 'Laptop',
  },
  {
    title: 'Sole Proprietors',
    description: 'Owners of small businesses trading in their own name, from trades and services to online shops.',
    icon: 'Store',
  },
  {
    title: 'Salaried People with Extra Income',
    description: 'Employees who also earn rental income, investment income or money from a side business.',
    icon: 'Wallet',
  },
];

export const individualServices = [
  'Income tax returns (ITR12), prepared, checked and submitted',
  'Provisional tax (IRP6) estimates and payments',
  'SARS registration and eFiling set-up',
  'Separating business and personal money, with simple bookkeeping',
  'Record-keeping and claimable expenses',
  'Rental and investment income, including capital gains',
  'SARS queries, verifications and objections',
  'Planning ahead: your rates, a cash buffer and big decisions',
];

export const individualProcess = [
  { step: 1, title: 'Send Your Documents', description: 'Upload your IRP5s, invoices, statements and receipts, using the checklist we send you.' },
  { step: 2, title: 'We Prepare and Check', description: 'We prepare your return, check every figure and flag anything you could still claim.' },
  { step: 3, title: 'You Approve', description: 'We take you through the return in plain language before anything is submitted.' },
  { step: 4, title: 'We Submit and Follow Up', description: "We file on eFiling, check SARS's assessment and handle any follow-up queries." },
];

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

export const individualFaqs = [
  {
    question: 'Do I need a separate bank account for my freelance work?',
    answer: "It isn't a legal requirement for a sole proprietor, but it is one of the best habits you can build. A separate account keeps your work income and costs in one place, makes your records and tax return far simpler, and shows you clearly what is yours to spend.",
  },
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
];
