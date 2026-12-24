export const dataProcess = [
  {
    id: 1,
    title: "Data Collection",
    description: "We start by bringing your financial and non-financial data into one place. With everything in one system, figures stop disagreeing between spreadsheets and progress can be tracked accurately.",
  },
  {
    id: 2,
    title: "Target Setting",
    description: "We help you set targets that are clear and measurable, so you, your board and your stakeholders can follow progress on financial and non-financial performance.",
  },
  {
    id: 3,
    title: "Forecasting",
    description: "We model the effect of operational changes or new targets on your financial and non-financial KPIs, so you can compare the cost of each option before you commit.",
  },
  {
    id: 4,
    title: "Shared Accountability",
    description: "We agree who owns each figure, in your teams and with your suppliers, so data quality improves year on year across your value chain.",
  },
];

export const dataServices = [
  {
    id: 'data',
    title: 'Data & Insights',
    description: 'Centralise your sustainability, operational and financial data, and track it against your targets on interactive dashboards.',
    href: '#dashboard',
  },
  {
    id: 'automation',
    title: 'Automation',
    description: 'Take repetitive tasks such as data capture, reconciliations and stock ordering off your team’s desk.',
    href: '#automation',
  },
];

export const automationTasks = [
  {
    id: 'utilities',
    title: 'Utility & Fuel Data Capture',
    description: 'Electricity, water and fuel figures are captured from bills and fuel cards each month and converted to emissions, ready for reporting.',
    flow: { from: 'Utility bills and fuel-card statements', step: 'Figures read each month and converted to emissions', to: 'Energy, water and emissions data, ready to report' },
  },
  {
    id: 'suppliers',
    title: 'Supplier Data Requests',
    description: 'Supplier questionnaires are issued, followed up and collected on a schedule, with responses checked as they arrive.',
    flow: { from: 'Your supplier list and questionnaire', step: 'Requests sent, reminders followed up, answers checked', to: 'Complete supplier responses in one place' },
  },
  {
    id: 'reconciliations',
    title: 'Reconciliations',
    description: 'Bank and ledger lines are matched automatically, leaving your team to review only the exceptions.',
    flow: { from: 'Bank statements and ledger entries', step: 'Lines matched automatically', to: 'Only the exceptions, for your team to review' },
  },
  {
    id: 'documents',
    title: 'Invoice & Document Capture',
    description: 'Invoices and supporting documents are read, validated and coded automatically, with duplicates flagged before they post.',
    flow: { from: 'Invoices and supporting documents', step: 'Read, validated and coded', to: 'Entries ready to post, with duplicates flagged' },
  },
  {
    id: 'expenses',
    title: 'Expense Claims & Approvals',
    description: 'Receipts are captured from email or a phone photo, checked against policy and routed for approval before they post to the ledger.',
    flow: { from: 'Receipts by email or phone photo', step: 'Checked against policy and sent for approval', to: 'Approved claims posted to the ledger' },
  },
  {
    id: 'stock',
    title: 'Inventory & Reordering',
    description: 'Stock on hand is matched against upcoming jobs and orders, and reorders are raised in time, so you never over-order or run short.',
    flow: { from: 'Stock on hand, upcoming jobs and orders', step: 'Stock matched against what is needed', to: 'Reorders raised in time' },
  },
  {
    id: 'checks',
    title: 'Data Checks & Alerts',
    description: 'Missing, late or unusual figures are flagged as they arrive, so issues are resolved before they reach a report.',
    flow: { from: 'Figures as they arrive', step: 'Checked for gaps, delays and unusual values', to: 'Alerts, before issues reach a report' },
  },
];

export const capabilities = [
  {
    title: 'Centralized Data Hub',
    description: 'Consolidate data from multiple sources into a single, reliable platform.',
  },
  {
    title: 'Custom Dashboards',
    description: 'Visualisations of the metrics that matter most to your stakeholders, available any time, on any device.',
  },
  {
    title: 'Target Tracking',
    description: 'Set, monitor, and report on financial and non-financial targets with real-time progress updates.',
  },
  {
    title: 'Scenario Modeling',
    description: 'Model the impact of strategic decisions on your Sustainability and financial KPIs.',
  },
  {
    title: 'Audit Trail',
    description: 'Complete transparency and traceability for all data changes and calculations.',
  },
  {
    title: 'No Licence Lock-In',
    description: 'Dashboards and automations built for you to own, without ongoing licence commitments.',
  },
];
