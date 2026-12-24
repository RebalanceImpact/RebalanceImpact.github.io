// Tax & Accounting section content (South Africa: SARS and CIPC), for the pages in
// src/pages/tax-accounting/. Framed on our information pack "Accounting, tax & CFO services" (2026):
// three practice areas, twelve services, and the four phases of a fractional CFO engagement.
// Name the credentials sparingly and in the plural ("Chartered Accountants", "registered tax
// practitioners"), never as "a Chartered Accountant".
// Figures that change yearly (thresholds, rates) are left out on purpose.
// CHECK EACH YEAR: the months in individualKeyDates. SARS sets the exact filing-season dates every year.
import { Building2, Briefcase } from 'lucide-react';

const IMAGES = '/assets/images/tax-accounting';

// Services: the essentials both audiences share, with links on to a page for each audience.
export const SERVICES_PATH = '/tax-accounting/services/';
export const BUSINESS_PATH = '/tax-accounting/businesses/';
export const FREELANCERS_PATH = '/tax-accounting/freelancers/';

// ---------------------------------------------------------------------------
// Home (/tax-accounting/)

export const taxHeroSlides = [
  {
    title: 'Accounting, Tax and CFO Services',
    subtitle: 'Tax, structuring, valuations and finance support for growing businesses, from the monthly books to board-level decisions.',
    ctaText: 'Get a Quote',
    ctaHref: '/tax-accounting/#contact-and-quote',
  },
  {
    title: 'A CFO Without the Full-Time Cost',
    subtitle: 'A part-time CFO who builds your finance function, reports to your board and leads funding and banking conversations.',
    ctaText: 'How It Works',
    ctaHref: `${BUSINESS_PATH}#fractional-cfo`,
  },
  {
    title: 'Personal Tax, Filed on Time',
    subtitle: 'For freelancers and individuals: provisional tax, your annual return and every SARS deadline, with everything you are entitled to claim.',
    ctaText: 'Freelancers & Individuals',
    ctaHref: FREELANCERS_PATH,
  },
];

export const businessInsightsFeature = {
  badge: 'Business Insights',
  title: 'See your business at a glance',
  lead: 'Live dashboards built from your own accounting data.',
  text: 'Revenue, expenses, profit and cash in one place, updated as your books are. Spot trends early and see which clients and costs drive your results.',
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
    alt: 'Business Insights demo dashboard with revenue, expenses, EBITDA, cash and debtors for an example business',
  },
};

// Who we are: the statement above the four points
export const taxIntro = 'A director-led finance practice that brings audit-trained rigour to the tax, accounts and decisions of growing businesses.';

export const taxValueProps = [
  {
    number: '01',
    title: 'CA(SA) Rigour',
    description: 'Trained in audit, so your numbers are prepared the way a reviewer will test them.',
  },
  {
    number: '02',
    title: 'Registered with SARS',
    description: 'Returns, submissions and SARS correspondence handled by registered tax practitioners.',
  },
  {
    number: '03',
    title: 'Digital-First Finance',
    description: 'Xero and Sage accounting, with Power BI dashboards and automations that cut manual work.',
  },
  {
    number: '04',
    title: 'Director-Led Advice',
    description: 'You work directly with the director doing the work, in plain language you can act on.',
  },
];

// The three practice areas and their twelve services, numbered through 01 to 12.
// Payroll and CIPC filings sit under Accounting & Fractional CFO, as part of the monthly work.
export const practiceAreas = [
  {
    id: 'tax-and-compliance',
    title: 'Tax & Compliance',
    intro: 'Advice you can rely on and every return filed on time, from the first question to the final submission.',
    summary: 'Tax advice and planning, provisional tax and every SARS submission, from the first question to the final return.',
    services: [
      { title: 'Tax Advice & Opinions', description: 'Clear written answers on income tax, VAT, employees’ tax and dividends tax, with the reasoning behind your position.' },
      { title: 'Tax Structuring & Planning', description: 'Transactions, remuneration and profit extraction structured efficiently, within the law and ready for SARS scrutiny.' },
      { title: 'Tax Calculations & Provisional Tax', description: 'Income tax computations, provisional tax estimates and deferred tax workings, reconciled to your accounts.' },
      { title: 'SARS Submissions & Correspondence', description: 'ITR14, IRP6, VAT201 and EMP201 filed on time, with verifications, audits, objections and SARS queries handled for you.' },
    ],
  },
  {
    id: 'structuring-and-advisory',
    title: 'Structuring & Advisory',
    intro: 'Group structures, valuations and advice that connect tax, risk and your commercial goals.',
    summary: 'Group structures, company valuations, budgets and forecasts, connecting tax, risk and your commercial goals.',
    services: [
      { title: 'Group Structure Design', description: 'Holding, operating and trust structures that separate risk, prepare for investment or sale and limit tax leakage.' },
      { title: 'Company Valuations', description: 'Documented valuations for share sales, shareholder exits, restructures, estate planning and funding rounds.' },
      { title: 'Business Advice', description: 'Practical advice on pricing, cash flow, growth and major decisions, grounded in your own numbers.' },
      {
        title: 'Budgets, Forecasts & Financial Models',
        description:
          'Budgets, rolling cash-flow forecasts and scenario models that show what a decision does to your profit, tax and cash before you make it. For example: hiring, raising your fees, buying or leasing equipment and vehicles, or funding through a loan, overdraft or invoice finance.',
      },
    ],
  },
  {
    id: 'accounting-and-cfo',
    title: 'Accounting & Fractional CFO',
    intro: 'Accurate monthly books and a senior finance lead, without the cost of a full-time CFO.',
    summary: 'Monthly books, management accounts and financial statements, and a senior finance lead without the cost of a full-time CFO.',
    services: [
      { title: 'Bookkeeping & Accounting', description: 'Monthly bookkeeping and bank, creditor and payroll reconciliations in Xero or Sage, kept current and ready for review.' },
      { title: 'Management Accounts & Financial Statements', description: 'Monthly management accounts with commentary, and annual financial statements under IFRS for SMEs, with independent reviews where they apply.' },
      { title: 'Fractional CFO Set-Up & Support', description: 'A part-time CFO who builds your finance function, reports to the board and leads funding and banking conversations.' },
      { title: 'Finance Controls, Systems & Dashboards', description: 'Approval workflows, inventory and creditor controls, and Power BI dashboards that give management one source of truth.' },
    ],
    also: 'Also part of the monthly work: payroll, payslips, EMP501 reconciliations and IRP5s, and company secretarial filings with CIPC, from annual returns to beneficial ownership.',
  },
];

// The home page's index of services: the practice areas, then the path for freelancers and individuals
export const taxServiceIndex = [
  ...practiceAreas.map((area) => ({
    title: area.title,
    description: area.summary,
    href: `${BUSINESS_PATH}#${area.id}`,
  })),
  {
    title: 'Freelancers & Individuals',
    description: 'Personal tax returns, provisional tax and SARS queries for people who work for themselves or earn more than a salary.',
    href: FREELANCERS_PATH,
  },
];

export const industries = {
  title: 'Industries we work with',
  names: ['Sport and leisure', 'Digital marketing', 'Media', 'Legal', 'Agriculture', 'Investment', 'Tourism'],
};

// ---------------------------------------------------------------------------
// Services (/tax-accounting/services/): what both audiences share

// The page opens with what everyone needs: accounting and tax side by side. Each row pairs an
// accounting habit with the tax result it makes possible (AccountingAndTax.jsx).
export const accountingAndTax = {
  title: 'Getting your accounting and tax right',
  intro: 'Accounting keeps a true record of the money coming in and going out. Tax is what you owe SARS on the result. They are separate jobs, but a tax return can only be as accurate as the records behind it, so we look after both.',
  accounting: { name: 'Accounting', tagline: 'A true record of your money' },
  tax: { name: 'Tax', tagline: 'What SARS needs from you, on time' },
  rows: [
    {
      accounting: { title: 'Keep business money separate', text: 'A business account for income and costs, and a set amount paid to yourself.' },
      tax: { title: 'Know what is taxable', text: 'Income and deductible costs are clear, so nothing is missed or claimed twice.' },
    },
    {
      accounting: { title: 'Record everything as you go', text: 'Invoices, receipts, contracts and bank statements, kept for five years.' },
      tax: { title: 'Claims that stand up', text: 'Every deduction is backed up, and SARS queries are quick to answer.' },
    },
    {
      accounting: { title: 'Reconcile every month', text: 'Your books matched to the bank, with sales and payroll up to date.' },
      tax: { title: 'Register and file on time', text: 'VAT once sales pass the compulsory threshold, PAYE, UIF and SDL when you employ people, and every return filed from the same records.' },
    },
    {
      accounting: { title: 'Plan your cash', text: 'A forecast that puts tax aside as money comes in.' },
      tax: { title: 'Pay without surprises', text: 'Provisional tax and VAT paid on time, so you avoid penalties and interest.' },
    },
    {
      accounting: { title: 'Close off the year', text: 'Annual financial statements for companies, with an independent review or audit where one is required.' },
      tax: { title: 'Your annual return', text: 'The company return (ITR14), or your own (ITR12), starts from these figures.' },
    },
  ],
  reverse: {
    lead: 'It works the other way too.',
    text: "Tax planning shapes decisions, such as how you pay yourself or when you buy equipment, and those decisions show up in next year's accounts.",
  },
};

// Strategy and decision-making, for both audiences ("a partner to build with" is the user's phrase)
export const partnerApproach = {
  title: 'A partner to build with',
  intro: 'Because we keep your books and do your tax, we know your numbers as well as you do. We use that to help you plan, so decisions about pricing, hiring, cash and growth are made with the facts in front of you.',
  points: [
    { title: 'Your numbers, explained', description: 'Regular reports in plain language, and dashboards that show what is driving your results.' },
    { title: 'A plan before big decisions', description: 'Budgets, cash-flow forecasts and what-if scenarios before you hire, change your prices or make a large purchase.' },
    { title: 'Tax planned ahead', description: 'We look at your year before it ends, so you structure, time and claim things the right way.' },
    { title: 'Direct access to the director', description: 'You work directly with the director doing the work, from your first invoice to your first employees.' },
  ],
};

// The two audiences, each with a page of its own. `jump` is the short form for the links above
// the accounting and tax columns; `links` go to the parts of each page.
export const audiences = [
  {
    id: 'business',
    label: 'For businesses',
    description: 'Growing companies: tax and compliance, structuring and valuations, monthly books and fractional CFO support.',
    jump: 'Tax, structuring, monthly books and fractional CFO support for growing companies.',
    href: BUSINESS_PATH,
    icon: Building2,
    links: [
      ...practiceAreas.map((area) => ({ label: area.title, href: `${BUSINESS_PATH}#${area.id}` })),
      { label: 'How a fractional CFO engagement runs', href: `${BUSINESS_PATH}#fractional-cfo` },
      { label: 'Questions from businesses', href: `${BUSINESS_PATH}#business-faqs` },
    ],
  },
  {
    id: 'individuals',
    label: 'For freelancers & individuals',
    description: 'People who work for themselves, trade in their own name or earn more than a salary.',
    jump: 'Your return, provisional tax and your own money, if you work for yourself or earn more than a salary.',
    href: FREELANCERS_PATH,
    icon: Briefcase,
    links: [
      { label: 'Own your work, and the money it earns', href: `${FREELANCERS_PATH}#your-money` },
      { label: 'What we do for you', href: `${FREELANCERS_PATH}#individual-services` },
      { label: 'How it works', href: `${FREELANCERS_PATH}#how-it-works` },
      { label: 'Your tax year at a glance', href: `${FREELANCERS_PATH}#key-dates` },
      { label: 'Questions from freelancers and individuals', href: `${FREELANCERS_PATH}#individual-faqs` },
    ],
  },
];

// ---------------------------------------------------------------------------
// For businesses (/tax-accounting/businesses/): the practice areas above, then the fractional CFO

export const businessPage = {
  title: 'Accounting, tax and CFO services for businesses',
  intro: 'Twelve services in three practice areas, from the monthly books to board-level decisions.',
};

// How a fractional CFO engagement runs (/tax-accounting/businesses/#fractional-cfo)
export const cfoEngagement = {
  title: 'How a fractional CFO engagement runs',
  subtitle: 'Four phases, from a first review to a finance function that runs every month.',
  note: 'Scope and time commitment are agreed upfront and adjust as the business grows.',
  phases: [
    { step: 1, title: 'Diagnose', points: ['Review your books, tax status and structure', 'Test controls and deadlines', 'Agree priorities and scope'] },
    { step: 2, title: 'Set Up', points: ['Clean up the ledger', 'Set up Xero or Sage and the reporting pack', 'Close tax compliance gaps'] },
    { step: 3, title: 'Run', points: ['Monthly close and management accounts', 'Tax returns filed on time', 'A rolling cash-flow forecast'] },
    { step: 4, title: 'Advise', points: ['Board and investor reporting', 'Decision support and modelling', 'Funding, structure and growth plans'] },
  ],
};

export const businessFaqs = [
  {
    question: 'Do you only handle compliance, or can you help us plan?',
    answer: 'Both. Compliance keeps you on the right side of SARS and CIPC, but the real value is in what your numbers tell you. We meet with you regularly to look at results, cash and upcoming decisions, and help you plan with budgets, forecasts and scenarios.',
  },
  {
    question: 'What is a fractional CFO, and when does a business need one?',
    answer: 'A fractional CFO is a part-time CFO: a senior finance lead who builds your finance function, reports to your board and leads funding and banking conversations, without the cost of a full-time hire. It often suits a business that has outgrown bookkeeping alone but does not yet need a full-time finance executive. Scope and time commitment are agreed upfront and adjust as the business grows.',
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
// For freelancers and individuals (/tax-accounting/freelancers/)

export const freelancersPage = {
  title: 'Tax for freelancers and individuals',
  intro: 'For people who work for themselves, trade in their own name or earn more than a salary: your annual return, provisional tax and every SARS deadline, with everything you are entitled to claim.',
  jumps: [
    { title: 'Your money', description: 'Keep work and personal money apart, and put tax aside as you go.', href: '#your-money' },
    { title: 'What we do', description: 'Returns, provisional tax and SARS queries, and what to send us.', href: '#individual-services' },
    { title: 'Key dates', description: 'Every provisional payment and filing deadline in the tax year.', href: '#key-dates' },
  ],
};

// Owning your money: keeping work income and personal money apart
export const ownYourMoney = {
  title: 'Own your work, and the money it earns',
  intro: 'When you work for yourself, every payment is yours to manage. We help you keep work money and personal money apart, put aside what SARS will need, and pay yourself a regular amount you can plan around.',
  points: [
    { title: 'A separate account for your work', description: 'Client payments and work costs in one account, apart from your personal spending.' },
    { title: 'Tax put aside as you go', description: 'A share of every payment set aside, so provisional tax is never a shock.' },
    { title: 'A regular amount for you', description: 'Paid from your work account into your own, so you can plan your life around it.' },
    { title: 'What you actually earned', description: 'Simple monthly numbers that show your income, your costs and what is truly yours.' },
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
  'Working out what each job really pays, once fuel, tolls and travel time are counted',
  'Setting rates that cover your costs, tax and time off',
  'Whether to register for VAT before you have to',
  'Buying or leasing a car or equipment',
  'Staying in your own name or forming a company',
];

// Beside the list of services: what people usually send for their return
export const whatToSend = {
  title: 'What to send us',
  intro: 'We send you a checklist each year. It usually includes:',
  items: [
    'Your IRP5, if you also earn a salary',
    'Invoices and bank statements for your work income',
    'Receipts for the work costs you claim',
    'A travel logbook, if you claim business travel',
    'Tax certificates for medical aid, retirement annuities and investments',
  ],
};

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
