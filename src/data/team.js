// About Us is written for the section it is read in: on Sustainability it is about our
// Chartered Accountants and Environmental Scientists; on Tax & Accounting, about accounting,
// tax and data management beyond the financial view.

const industryPillar = {
  id: 1,
  title: "Industry Experience",
  description: "Global sector experience (mining, agriculture, energy, financial), covering international listings. Expertise covers managing SOX controls, committee membership, and high-level advisory with national governments and the UN.",
  color: "forest",
};

const industryCircle = {
  title: "Industry Experience",
  items: [
    "Mining & Resources",
    "Financial Services",
    "Agriculture & Food",
    "Manufacturing",
    "Retail & Consumer",
    "Technology",
  ],
};

const industrySpecialists = {
  title: "Industry Specialists",
  description: "Sector knowledge across mining, financial services, manufacturing, retail and technology.",
};

export const aboutContent = {
  sustainability: {
    subtitle: "Where financial expertise meets environmental science.",
    mission: "Practical help, from sustainability reporting to climate strategy, that turns technical detail into sound business decisions.",
    pillars: [
      industryPillar,
      {
        id: 2,
        title: "Financial Expertise",
        description: "Extensive experience in sustainability and financial assurance for industry leaders, advisory work for first-time CSRD reporters, and assurance readiness engagements, across regulatory frameworks like GRI, Responsible Sourcing, ISSB and CSRD.",
        color: "accent",
      },
      {
        id: 3,
        title: "Environmental Science",
        description: "Experience with global energy systems, scenario development, global climate models, and corporate climate action analysis. Demonstrated expertise in tracking, processing, and analysing climate commitments from over 10,000 companies worldwide, providing valuable insights into diverse climate strategies and pathways.",
        color: "sage",
      },
    ],
    venn: {
      topCircle: industryCircle,
      bottomLeftCircle: {
        title: "Financial Expertise",
        items: [
          "Chartered Accountants",
          "Financial Reporting",
          "Investor Relations",
          "Risk Quantification",
          "Audit & Assurance",
          "Integrated Reporting",
        ],
      },
      bottomRightCircle: {
        title: "Environmental Science",
        items: [
          "Climate Research",
          "Emissions Accounting",
          "Climate Modelling",
          "Sustainability Metrics",
          "Data Analysis",
        ],
      },
    },
    team: [
      {
        title: "Chartered Accountants",
        description: "Financial reporting, assurance and investor communication, so your sustainability figures hold up as well as your financial ones.",
      },
      {
        title: "Environmental Scientists",
        description: "Climate research and modelling, emissions accounting and sustainability impact analysis.",
      },
      industrySpecialists,
      {
        title: "Data Analysts",
        description: "Complex data analysed and presented clearly, so you can act on it.",
      },
      {
        title: "Strategy Consultants",
        description: "Sustainability plans that support your business strategy rather than sit beside it.",
      },
      {
        title: "Compliance Experts",
        description: "Regulatory requirements and reporting standards, and how they apply to you.",
      },
    ],
    ctaSubtitle: "Tell us what you're working on, from a first report to a climate strategy, and we'll take it from there.",
  },

  taxAccounting: {
    subtitle: "Where financial expertise meets data and analytics.",
    mission: "Practical help, from the monthly books to tax and strategy, that turns technical detail into sound business decisions.",
    pillars: [
      industryPillar,
      {
        id: 2,
        title: "Financial & Tax Expertise",
        description: "Accounts under IFRS for SMEs, management reporting, tax advice and structuring, company valuations and SARS submissions, for owner-managed businesses, groups, freelancers and individuals.",
        color: "accent",
      },
      {
        id: 3,
        title: "Data & Analytics",
        description: "Data management and analysis at scale, including tracking and analysing the climate commitments of over 10,000 companies worldwide. We bring the same skills to your operational, customer and financial data, so you see more than the ledger shows.",
        color: "sage",
      },
    ],
    venn: {
      topCircle: industryCircle,
      bottomLeftCircle: {
        title: "Financial & Tax",
        items: [
          "Financial Statements",
          "Management Accounts",
          "Tax Structuring",
          "Company Valuations",
          "SARS Submissions",
          "Fractional CFO",
        ],
      },
      bottomRightCircle: {
        title: "Data & Analytics",
        items: [
          "Data Management",
          "Dashboards & KPIs",
          "Forecasts & Models",
          "Process Automation",
          "Operational Data",
        ],
      },
    },
    team: [
      {
        title: "Chartered Accountants",
        description: "Bookkeeping, management accounts and financial statements, prepared to the standard lenders, investors and buyers expect.",
      },
      {
        title: "Registered Tax Practitioners",
        description: "Business and personal tax returns, tax advice and structuring, and representing clients with SARS on queries, audits and objections.",
      },
      {
        title: "Data Analysts",
        description: "Operational, customer and financial data joined up, analysed and presented clearly, so decisions rest on more than the ledger.",
      },
      industrySpecialists,
      {
        title: "Business Advisers",
        description: "Budgets, forecasts and financial models that support your decisions, from pricing and hiring to funding and growth.",
      },
      {
        title: "Compliance Experts",
        description: "SARS and CIPC requirements and deadlines, and how they apply to you.",
      },
    ],
    ctaSubtitle: "Tell us about your business or your tax situation, and we'll take it from there.",
  },
};

export default aboutContent;
