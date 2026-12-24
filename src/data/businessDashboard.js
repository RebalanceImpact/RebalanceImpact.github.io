/**
 * Demo dataset for the Business view of the dashboard on /data-kpis/.
 *
 * One row per month (2023 to 2025) for a fictional services business (all
 * client and supplier names are invented), as it looks once the general
 * ledger, bank feed and debtors ledger are joined. Cash, receivables and
 * payables roll forward month by month, and the ledger transactions are
 * generated from the same figures, so every view reconciles.
 *
 * The rows follow a story (see BUSINESS_STORY): a larger contract with Marula
 * Bend Freight from July 2024, fee increases each March, two consultants
 * hired in September 2025, and Quillstone Retail paying more slowly from June
 * 2025. The charts mark these events and the insights explain movements with
 * them.
 */
import { MONTH_LABELS, MONTH_NAMES, mulberry32, sum, monthIndex, fmt } from './demoDashboard';

export const BUSINESS_YEARS = [2024, 2025];
const FIRST_YEAR = 2023;

// `days` is how long each client usually takes to pay.
export const CLIENTS = [
  { id: 'quillstone', name: 'Quillstone Retail', share: 0.33, days: 48 },
  { id: 'marula', name: 'Marula Bend Freight', share: 0.27, days: 33 },
  { id: 'thornvey', name: 'Thornvey Hospitality', share: 0.16, days: 41 },
  { id: 'other', name: 'Other clients', share: 0.24, days: 37, parties: ['Orrinvale Health', 'Pebblecrest Events', 'Saltwick Studio'] },
];

export const EXPENSES = [
  { id: 'salaries', name: 'Salaries & wages', share: 0.56, party: 'Payroll', type: 'Payroll journal', description: 'Monthly salaries', day: 25 },
  { id: 'rent', name: 'Rent & utilities', share: 0.13, party: 'Wrenfield Properties', type: 'Supplier invoice', description: 'Office rent and utilities', day: 1 },
  { id: 'software', name: 'Software & subscriptions', share: 0.08, party: 'Halcyra Software', type: 'Debit order', description: 'Software licences', day: 3 },
  { id: 'marketing', name: 'Marketing & travel', share: 0.11, party: 'Various suppliers', type: 'Supplier invoice', description: 'Campaigns and client travel', day: 14 },
  { id: 'other', name: 'Other expenses', share: 0.12, party: 'Various suppliers', type: 'Supplier invoice', description: 'Insurance, fees and sundries', day: 18 },
];

export const BUSINESS_TARGETS = { debtorDays: 45 };

export const BUSINESS_STORY = {
  marula: { year: 2024, month: 6, before: 0.55, staff: 0.07 }, // larger contract from July 2024; one more person on it
  fees: [
    { year: 2024, month: 2, rise: 0.05 },
    { year: 2025, month: 2, rise: 0.08 },
  ], // annual fee increases from March
  hires: { year: 2025, month: 8, rise: 0.12 }, // two consultants from September 2025
  quillstone: { year: 2025, month: 5, days: 86, over: 7 }, // pays more slowly from June 2025, reaching 86 days by December
};

const REVENUE_BASE = 2.45e6;
const OPEX_BASE = 1.8e6;
const OPEX_INFLATION = 0.065;
const DEPRECIATION = 38000;
// Every client pays faster each year as collections improve.
const COLLECTION = { 2023: 1.25, 2024: 1.12, 2025: 1 };
const PAYABLE_RATIO = 0.32;
const TAX_RATE = 0.27;
const DIVIDEND_SHARE = 0.8; // of prior-year profit after tax, paid in March
const SERVICES = ['Monthly retainer', 'Project delivery', 'Consulting hours', 'Workshop facilitation', 'Reporting support'];

const rand = mulberry32(20250901);
const jitter = (pct) => 1 + (rand() * 2 - 1) * pct;
const isFrom = (event, year, month) => monthIndex(year, month) >= monthIndex(event.year, event.month);
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

const priceIndex = (year, month) =>
  BUSINESS_STORY.fees.reduce((p, f) => (isFrom(f, year, month) ? p * (1 + f.rise) : p), 1);

const clientDays = (client, year, month) => {
  const q = BUSINESS_STORY.quillstone;
  const base = client.days * COLLECTION[year];
  if (client.id !== 'quillstone' || !isFrom(q, year, month)) return base;
  const progress = Math.min(1, (monthIndex(year, month) - monthIndex(q.year, q.month) + 1) / q.over);
  return base + (q.days - base) * progress;
};

// Share of a client's balance that is current, 30-60 days and over 60 days, from how long it takes to pay.
const ageing = (days) => {
  const current = clamp(30 / days, 0.3, 0.95);
  const late = clamp(((days - 40) / days) * 0.7, 0.06, 0.6);
  return { current, mid: Math.max(0, 1 - current - late), late };
};

export const businessRecords = (() => {
  const rows = [];
  let cash = 1.8e6;
  let prev = null;
  let profitSinceTax = 0;
  let profitThisYear = 0;
  let profitLastYear = 0;

  [FIRST_YEAR, ...BUSINESS_YEARS].forEach((year) => {
    profitLastYear = profitThisYear;
    profitThisYear = 0;

    MONTH_LABELS.forEach((_, m) => {
      const t = year - FIRST_YEAR + m / 12;
      const season = 1 + 0.07 * Math.sin((2 * Math.PI * (m - 1)) / 12) - (m === 0 || m === 11 ? 0.12 : 0);
      const scale = REVENUE_BASE * (1 + 0.02 * t) * priceIndex(year, m) * season * jitter(0.04);
      const marulaOn = isFrom(BUSINESS_STORY.marula, year, m);
      const clientRevenue = Object.fromEntries(
        CLIENTS.map((c) => [c.id, scale * c.share * (c.id === 'marula' && !marulaOn ? BUSINESS_STORY.marula.before : 1) * jitter(0.08)])
      );
      const revenue = sum(Object.values(clientRevenue), (v) => v);

      const staff = (marulaOn ? 1 + BUSINESS_STORY.marula.staff : 1) * (isFrom(BUSINESS_STORY.hires, year, m) ? 1 + BUSINESS_STORY.hires.rise : 1);
      const costBase = OPEX_BASE * (1 + OPEX_INFLATION) ** (year - FIRST_YEAR) * jitter(0.02);
      const expenses = Object.fromEntries(
        EXPENSES.map((e) => [e.id, costBase * e.share * (e.id === 'salaries' ? staff : jitter(0.1))])
      );
      const opex = sum(Object.values(expenses), (v) => v);
      const ebitda = revenue - opex;
      const profit = ebitda - DEPRECIATION;

      // Receivables: each client's balance is its recent billing times the days it takes to pay.
      const clientDebtors = Object.fromEntries(
        CLIENTS.map((c) => {
          const billed = prev ? (clientRevenue[c.id] + prev.clientRevenue[c.id]) / 2 : clientRevenue[c.id];
          const days = clientDays(c, year, m);
          const balance = (billed / 30.4) * days * jitter(0.03);
          const a = ageing(days);
          return [c.id, { balance, days, current: balance * a.current, mid: balance * a.mid, late: balance * a.late }];
        })
      );
      const debtors = sum(Object.values(clientDebtors), 'balance');

      const payables = opex * PAYABLE_RATIO;
      const cashIn = revenue - (debtors - (prev ? prev.debtors : debtors));
      profitSinceTax += profit;
      profitThisYear += profit;
      const tax = m === 1 || m === 7 ? Math.max(0, profitSinceTax) * TAX_RATE : 0;
      if (tax) profitSinceTax = 0;
      const dividend = m === 2 ? Math.max(0, profitLastYear) * (1 - TAX_RATE) * DIVIDEND_SHARE : 0;
      const cashOut = opex - (payables - (prev ? prev.payables : payables)) + tax + dividend;
      cash += cashIn - cashOut;

      const row = {
        year,
        month: m,
        revenue,
        clientRevenue,
        opex,
        expenses,
        depreciation: DEPRECIATION,
        ebitda,
        profit,
        tax,
        dividend,
        cashIn,
        cashOut,
        cashBalance: cash,
        debtors,
        clientDebtors,
        debtorsCurrent: sum(Object.values(clientDebtors), 'current'),
        debtors30: sum(Object.values(clientDebtors), 'mid'),
        debtors60: sum(Object.values(clientDebtors), 'late'),
        payables,
      };
      rows.push(row);
      prev = row;
    });
  });

  return rows;
})();

// ---------------------------------------------------------------------------
// General ledger lines, generated from the monthly figures above.
// ---------------------------------------------------------------------------

const pad = (n, width) => String(n).padStart(width, '0');

export const ledger = (() => {
  const gl = mulberry32(777);
  const day = () => 2 + Math.floor(gl() * 26);
  let invoiceNo = 1040;
  let receiptNo = 610;
  let billNo = 2210;
  const lines = [];

  businessRecords.forEach((r) => {
    const month = [];
    const push = (line) => month.push({ year: r.year, month: r.month, ...line });

    CLIENTS.forEach((c) => {
      const parties = c.parties || [c.name];
      const splits = c.parties ? [0.45, 0.35, 0.2] : c.share > 0.2 ? [0.6, 0.4] : [1];
      const invoices = c.parties ? parties.map((p, i) => [p, splits[i]]) : splits.map((s) => [c.name, s]);
      invoices.forEach(([party, share]) => {
        invoiceNo += 1;
        push({
          day: day(),
          account: 'Sales',
          party,
          reference: `INV${pad(invoiceNo, 6)}`,
          type: 'Tax invoice',
          description: SERVICES[Math.floor(gl() * SERVICES.length)],
          debit: 0,
          credit: r.clientRevenue[c.id] * share,
        });
      });
      const receiptShare = r.clientRevenue[c.id] / r.revenue;
      parties.forEach((party, i) => {
        receiptNo += 1;
        push({
          day: day(),
          account: 'Bank',
          party,
          reference: `RCT${pad(receiptNo, 5)}`,
          type: 'Receipt',
          description: 'EFT received',
          debit: r.cashIn * receiptShare * (c.parties ? [0.45, 0.35, 0.2][i] : 1),
          credit: 0,
        });
      });
    });

    EXPENSES.forEach((e) => {
      billNo += 1;
      push({
        day: e.day,
        account: e.name,
        party: e.party,
        reference: e.id === 'salaries' ? `PAY-${r.year}${pad(r.month + 1, 2)}` : `BILL${pad(billNo, 5)}`,
        type: e.type,
        description: e.description,
        debit: r.expenses[e.id],
        credit: 0,
      });
    });

    if (r.tax) {
      push({ day: 28, account: 'Income tax', party: 'SARS', reference: `ITR-${r.year}${pad(r.month + 1, 2)}`, type: 'Payment', description: 'Provisional tax', debit: r.tax, credit: 0 });
    }
    if (r.dividend) {
      push({ day: 20, account: 'Dividends paid', party: 'Shareholders', reference: `DIV-${r.year}`, type: 'Payment', description: 'Annual dividend', debit: r.dividend, credit: 0 });
    }

    lines.push(...month.sort((a, b) => a.day - b.day));
  });

  return lines;
})();

// ---------------------------------------------------------------------------
// Selection helpers. `month` is 'all' for the full year or 0-11.
// ---------------------------------------------------------------------------

const inPeriod = (r, year, month) => r.year === year && (month === 'all' || r.month === month);

export const selectBusiness = (year, month = 'all') => businessRecords.filter((r) => inPeriod(r, year, month));
export const ledgerFor = (year, month) => ledger.filter((l) => inPeriod(l, year, month));

/** The record at the end of the period, for balances. */
export const periodEnd = (year, month) => selectBusiness(year, month === 'all' ? MONTH_LABELS.length - 1 : month)[0];

/** Average month-end receivables as days of revenue over the period. */
export const debtorDays = (rows) => {
  const revenue = sum(rows, 'revenue');
  return revenue ? (sum(rows, 'debtors') / revenue) * 30.4 : 0;
};

export const clientTotals = (rows) =>
  CLIENTS.map((c) => ({ ...c, value: sum(rows, (r) => r.clientRevenue[c.id]) }));

// ---------------------------------------------------------------------------
// Events marked on the charts: `charts` says where each appears.
// ---------------------------------------------------------------------------

const STORY_EVENTS = [
  {
    id: 'marula',
    year: 2024,
    month: 6,
    label: 'Marula contract',
    detail: 'Marula Bend Freight moved to a larger two-year contract in July 2024, nearly doubling its monthly fees.',
    charts: ['revenue'],
  },
  {
    id: 'fees-2024',
    year: 2024,
    month: 2,
    label: 'Fees up 5%',
    detail: 'The annual fee increase of 5% took effect in March 2024.',
    charts: ['revenue'],
  },
  {
    id: 'fees-2025',
    year: 2025,
    month: 2,
    label: 'Fees up 8%',
    detail: 'The annual fee increase of 8% took effect in March 2025, with no matching rise in costs.',
    charts: ['revenue'],
  },
  {
    id: 'hires',
    year: 2025,
    month: 8,
    label: 'Two hires',
    detail: 'Two consultants joined in September 2025, adding about 12% to salaries.',
    charts: ['revenue'],
  },
  {
    id: 'quillstone',
    year: 2025,
    month: 5,
    label: 'Quillstone slows',
    detail: 'Quillstone Retail began paying later from June 2025. Its balance over 60 days grew each month.',
    charts: ['cash', 'bank'],
  },
];

const average = (rows, fn) => (rows.length ? sum(rows, fn) / rows.length : 0);
const changeText = (now, before) => `${now >= before ? 'up' : 'down'} ${Math.abs(((now - before) / before) * 100).toFixed(0)}%`;

// What each event did, from the records: `rows` are its year's months.
const STORY_IMPACTS = {
  marula: (rows, e) => {
    const fees = (r) => r.clientRevenue.marula;
    return `Marula Bend Freight's fees averaged ${fmt.rand(average(rows.filter((r) => r.month >= e.month), fees))} a month from July, against ${fmt.rand(
      average(rows.filter((r) => r.month < e.month), fees)
    )} before.`;
  },
  // Marula Bend Freight's contract changed in July 2024, so it is left out
  fees: (rows, e) => {
    const others = (r) => r.revenue - r.clientRevenue.marula;
    const after = sum(rows.filter((r) => r.month >= e.month), others);
    const before = sum(selectBusiness(e.year - 1).filter((r) => r.month >= e.month), others);
    return `Fees from every client but Marula Bend Freight, whose contract changed in July 2024, were ${changeText(
      after,
      before
    )} from March to December on the same months a year earlier.`;
  },
  hires: (rows, e) => {
    const pay = (r) => r.expenses.salaries;
    return `Salaries averaged ${fmt.rand(average(rows.filter((r) => r.month >= e.month), pay))} a month from September, against ${fmt.rand(
      average(rows.filter((r) => r.month < e.month), pay)
    )} before.`;
  },
  quillstone: (rows, e) => {
    const before = rows[e.month - 1].clientDebtors.quillstone;
    const end = rows[rows.length - 1].clientDebtors.quillstone;
    return `It took ${Math.round(before.days)} days to pay in May and ${Math.round(end.days)} by December. Its balance over 60 days grew from ${fmt.rand(
      before.late
    )} to ${fmt.rand(end.late)}.`;
  },
};
const impactOf = (e) => {
  const rows = selectBusiness(e.year);
  const fn = STORY_IMPACTS[e.id.startsWith('fees') ? 'fees' : e.id];
  return fn ? fn(rows, e) : null;
};

/**
 * Events for one chart and year, as chart annotations (index = month), with
 * what each did (`impact`). They are notes on the timeline and never filter.
 */
export const businessEventsFor = (chart, year) => {
  const story = STORY_EVENTS.filter((e) => e.year === year && e.charts.includes(chart)).map((e) => ({
    ...e,
    index: e.month,
    end: null,
    when: `From ${MONTH_NAMES[e.month]} ${e.year}`,
    impact: impactOf(e),
  }));
  if (chart !== 'cash' && chart !== 'bank') return story;
  // Tax and the dividend recur each year; their amounts come from the records.
  const payments = selectBusiness(year)
    .filter((r) => r.tax || r.dividend)
    .map((r) => ({
      id: `${r.dividend ? 'dividend' : 'tax'}-${r.month}`,
      year,
      month: r.month,
      index: r.month,
      end: null,
      label: r.dividend ? 'Dividend' : 'Provisional tax',
      detail: r.dividend
        ? `Annual dividend of ${fmt.rand(r.dividend)} paid to shareholders.`
        : `Provisional tax of ${fmt.rand(r.tax)} paid to SARS.`,
      when: `${MONTH_NAMES[r.month]} ${year}`,
      impact: `The bank balance ended ${MONTH_NAMES[r.month]} at ${fmt.rand(r.cashBalance)}, after ${fmt.rand(r.cashOut)} paid out that month.`,
    }));
  return [...payments, ...story].sort((a, b) => a.index - b.index);
};
