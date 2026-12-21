/**
 * Decision planner for the Business view of the dashboard on /data-kpis/: a
 * two-year monthly forecast (2026 and 2027) from the business's December 2025
 * run-rate, run once for "do nothing" and once for each option of a decision,
 * so the options can be compared on profit and on cash.
 *
 * The forecast follows the same mechanics as the records in
 * businessDashboard.js: each client's fees follow the season and pay in that
 * client's debtor days, costs rise each January, a third of each month's
 * costs is paid the month after, and provisional tax is paid in February and
 * August, and the dividend each March is 80% of the year before's profit
 * after tax. Fees are held at 2025 levels unless a decision changes them, so
 * the comparison shows what the decision itself does. The business is
 * fictional.
 */
import { MONTH_LABELS, MONTH_NAMES, sum, fmt } from './demoDashboard';
import { CLIENTS, businessRecords } from './businessDashboard';

export const FORECAST_YEARS = [2026, 2027];
const SPAN = FORECAST_YEARS.length * 12;
const LAST_ACTUAL = 2025;
const TAX_RATE = 0.27;
const COST_RISE = 0.065; // each January
const GROWTH = 0.02; // a year, in the volume of work
const PAID_LATER = 0.32; // share of each month's costs paid the month after
const DEPRECIATION = 38000;
const DAY = 30.4;
const DIVIDEND_SHARE = 0.8; // of the year before's profit after tax, paid in March
const NEW_WORK_DAYS = 40; // how long new work usually takes to be paid

// Month t of the forecast (0 = January 2026)
export const forecastMonths = Array.from({ length: SPAN }, (_, t) => {
  const year = FORECAST_YEARS[0] + Math.floor(t / 12);
  const month = t % 12;
  return { t, year, month, key: `${year}-${month}`, short: `${MONTH_LABELS[month]} ${year}`, long: `${MONTH_NAMES[month]} ${year}` };
});
const when = (t) => forecastMonths[t].long;

// The season, as in the records: quieter in December and January.
const season = (m) => 1 + 0.07 * Math.sin((2 * Math.PI * (m - 1)) / 12) - (m === 0 || m === 11 ? 0.12 : 0);

// The starting point: the last four months of 2025, after the September hires.
const actual = businessRecords.filter((r) => r.year === LAST_ACTUAL);
const recent = actual.slice(-4);
const december = actual[actual.length - 1];
const runRate = Object.fromEntries(
  CLIENTS.map((c) => [c.id, sum(recent, (r) => r.clientRevenue[c.id] / season(r.month)) / recent.length])
);
const opexRate = sum(recent, 'opex') / recent.length;
export const CLIENT_DAYS = Object.fromEntries(CLIENTS.map((c) => [c.id, december.clientDebtors[c.id].days]));
const openingCash = december.cashBalance;
// Profit since the August 2025 provisional tax payment, due in February 2026
const openingProfitSinceTax = sum(
  actual.filter((r) => r.month > 7),
  'profit'
);

// Revenue invoiced in month i (t from January 2026; negative for 2025) is paid
// `days` later, split across the two months either side.
const scatter = (cash, i, amount, days) => {
  const lag = days / DAY;
  const whole = Math.floor(lag);
  const part = lag - whole;
  [
    [i + whole, amount * (1 - part)],
    [i + whole + 1, amount * part],
  ].forEach(([t, v]) => {
    if (t >= 0 && t < SPAN) cash[t] += v;
  });
};

/**
 * One run of the forecast. `plan` changes the do-nothing case:
 * - `clients`: per client, `price` (fee factor from `priceFrom`), `lost`
 *   (share of its work that leaves from `lostFrom`), `days` (debtor days for
 *   invoices from January 2026) and `finance` (invoices sold for cash at this
 *   rate a month for the days they would have been outstanding).
 * - `work`: new streams of fees: { from, monthly, days, ramp } where `ramp`
 *   is the months to reach the full monthly amount.
 * - `staff`: people added: { from, count, salary }.
 */
const run = (plan = {}) => {
  const receipts = Array(SPAN).fill(0);
  const revenue = Array(SPAN).fill(0);
  const costs = Array(SPAN).fill(0);
  const finance = Array(SPAN).fill(0);

  // 2025 invoices still being paid in 2026, at the days each client took then
  actual.forEach((r, k) => {
    const i = k - 12;
    CLIENTS.forEach((c) => scatter(receipts, i, r.clientRevenue[c.id], r.clientDebtors[c.id].days));
  });

  forecastMonths.forEach(({ t, month }) => {
    const growth = (1 + GROWTH) ** ((t + 1) / 12);
    CLIENTS.forEach((c) => {
      const p = plan.clients?.[c.id] || {};
      const price = t >= (p.priceFrom ?? 0) ? (p.price ?? 1) : 1;
      const kept = t >= (p.lostFrom ?? 0) ? 1 - (p.lost ?? 0) : 1;
      const billed = runRate[c.id] * season(month) * growth * price * kept;
      revenue[t] += billed;
      const days = p.days ?? CLIENT_DAYS[c.id];
      if (p.finance) {
        finance[t] += billed * p.finance * (days / DAY);
        scatter(receipts, t, billed, 5);
      } else scatter(receipts, t, billed, days);
    });
    (plan.work || []).forEach((w) => {
      if (t < w.from) return;
      const share = w.ramp ? Math.min(1, (t - w.from) / w.ramp) : 1;
      const billed = w.monthly * share * season(month);
      revenue[t] += billed;
      scatter(receipts, t, billed, w.days);
    });
    const salaries = sum(
      (plan.staff || []).filter((s) => t >= s.from),
      (s) => s.count * s.salary
    );
    costs[t] = opexRate * (1 + COST_RISE) ** (Math.floor(t / 12) + 1) + salaries * (1 + COST_RISE) ** Math.floor(t / 12);
  });

  const cash = [];
  const profit = [];
  let balance = openingCash;
  let sinceTax = openingProfitSinceTax;
  let lastYearProfit = sum(actual, 'profit');
  let thisYearProfit = 0;
  forecastMonths.forEach(({ t, month }) => {
    if (month === 0 && t) {
      lastYearProfit = thisYearProfit;
      thisYearProfit = 0;
    }
    const p = revenue[t] - costs[t] - finance[t] - DEPRECIATION;
    profit.push(p);
    thisYearProfit += p;
    sinceTax += p;
    const tax = month === 1 || month === 7 ? Math.max(0, sinceTax) * TAX_RATE : 0;
    if (month === 1 || month === 7) sinceTax = 0;
    const dividend = month === 2 ? Math.max(0, lastYearProfit) * (1 - TAX_RATE) * DIVIDEND_SHARE : 0;
    const paid = costs[t] * (1 - PAID_LATER) + (t ? costs[t - 1] : december.opex) * PAID_LATER + finance[t];
    balance += receipts[t] - paid - tax - dividend;
    cash.push(balance);
  });
  return { cash, profit, revenue, costs };
};

// ---------------------------------------------------------------------------
// The decisions: each has inputs (with limits) and two options against doing nothing
// ---------------------------------------------------------------------------

const pct = (v) => `${v}%`;
const NEW_CLIENT_FROM = 3; // April 2026
const LATER = 6; // July 2026

export const DECISIONS = [
  {
    id: 'client',
    label: 'New client',
    question: (v) =>
      `A new client offers work worth ${fmt.rand(v.fee)} a month from April 2026, but wants ${v.terms} days to pay. Do you accept, counter with shorter terms, or decline?`,
    inputs: [
      { id: 'fee', label: 'Monthly fees', type: 'range', min: 150000, max: 600000, step: 25000, format: (v) => fmt.rand(v) },
      { id: 'terms', label: 'Days they want to pay in', type: 'choice', options: [60, 90, 120], format: (v) => `${v} days` },
      { id: 'people', label: 'People needed for the work', type: 'choice', options: [0, 1, 2, 3], format: (v) => String(v) },
      { id: 'discount', label: 'Discount offered for 30 days', type: 'range', min: 0, max: 8, step: 0.5, format: pct },
    ],
    defaults: { fee: 350000, terms: 90, people: 1, discount: 3 },
    options: (v) => [
      {
        id: 'accept',
        name: `Accept ${v.terms}-day terms`,
        plan: {
          work: [{ from: NEW_CLIENT_FROM, monthly: v.fee, days: v.terms, ramp: 0 }],
          staff: [{ from: NEW_CLIENT_FROM - 1, count: v.people, salary: 65000 }],
        },
      },
      {
        id: 'counter',
        name: `Counter with 30 days for ${v.discount}% off`,
        plan: {
          work: [{ from: NEW_CLIENT_FROM, monthly: v.fee * (1 - v.discount / 100), days: 30, ramp: 0 }],
          staff: [{ from: NEW_CLIENT_FROM - 1, count: v.people, salary: 65000 }],
        },
      },
    ],
    none: 'Decline',
  },
  {
    id: 'hire',
    label: 'Hire consultants',
    question: (v) =>
      `There is demand for more work. Do you hire ${v.count === 1 ? 'a consultant' : `${v.count} consultants`} in January, ${
        v.count === 1 ? 'wait until July' : 'hire in two waves'
      }, or hold off?`,
    inputs: [
      { id: 'count', label: 'Consultants', type: 'choice', options: [1, 2, 3, 4], format: (v) => String(v) },
      { id: 'salary', label: 'Cost of each a month', type: 'range', min: 45000, max: 95000, step: 5000, format: (v) => fmt.rand(v) },
      { id: 'fees', label: 'Fees each brings in a month, once busy', type: 'range', min: 60000, max: 200000, step: 10000, format: (v) => fmt.rand(v) },
      { id: 'ramp', label: 'Months until fully busy', type: 'choice', options: [1, 3, 6], format: (v) => String(v) },
    ],
    defaults: { count: 2, salary: 65000, fees: 120000, ramp: 3 },
    options: (v) => {
      const hire = (from, count) => ({
        work: [{ from, monthly: v.fees * count, days: NEW_WORK_DAYS, ramp: v.ramp }],
        staff: [{ from, count, salary: v.salary }],
      });
      const now = hire(0, v.count);
      const first = Math.ceil(v.count / 2);
      const waves =
        v.count === 1
          ? hire(LATER, 1)
          : { work: [...hire(0, first).work, ...hire(LATER, v.count - first).work], staff: [...hire(0, first).staff, ...hire(LATER, v.count - first).staff] };
      return [
        { id: 'now', name: v.count === 1 ? 'Hire in January' : v.count === 2 ? 'Hire both in January' : `Hire all ${v.count} in January`, plan: now },
        { id: 'waves', name: v.count === 1 ? 'Hire in July' : `Hire ${first} in January, ${v.count - first} in July`, plan: waves },
      ];
    },
    none: 'Hold off',
  },
  {
    id: 'collect',
    label: 'Collect faster',
    question: (v) =>
      `Quillstone Retail, the largest client, now takes ${Math.round(CLIENT_DAYS.quillstone)} days to pay. Do you offer ${v.discount}% off for paying within 30 days, sell its invoices to a finance house at ${v.rate}% a month, or wait?`,
    inputs: [
      { id: 'discount', label: 'Discount for paying in 30 days', type: 'range', min: 0.5, max: 5, step: 0.5, format: pct },
      { id: 'rate', label: 'Invoice finance cost a month', type: 'range', min: 0.5, max: 3, step: 0.25, format: pct },
    ],
    defaults: { discount: 2, rate: 1.5 },
    options: (v) => [
      { id: 'discount', name: `Offer ${v.discount}% off to pay in 30 days`, plan: { clients: { quillstone: { price: 1 - v.discount / 100, days: 30 } } } },
      { id: 'finance', name: `Finance its invoices at ${v.rate}%`, plan: { clients: { quillstone: { finance: v.rate / 100 } } } },
    ],
    none: 'Wait',
  },
  {
    id: 'fees',
    label: 'Fee rise',
    question: (v) =>
      `Costs rise about 6.5% each January. Do you raise fees ${v.high}% from March 2026 and risk losing some work, raise them ${v.low}%, or hold them?`,
    inputs: [
      { id: 'high', label: 'Higher rise', type: 'range', min: 4, max: 15, step: 1, format: pct },
      { id: 'highLost', label: 'Work lost at the higher rise', type: 'range', min: 0, max: 20, step: 1, format: pct },
      { id: 'low', label: 'Lower rise', type: 'range', min: 1, max: 8, step: 1, format: pct },
      { id: 'lowLost', label: 'Work lost at the lower rise', type: 'range', min: 0, max: 10, step: 1, format: pct },
    ],
    defaults: { high: 9, highLost: 8, low: 5, lowLost: 1 },
    options: (v) => {
      const rise = (r, lost) => ({
        clients: Object.fromEntries(CLIENTS.map((c) => [c.id, { price: 1 + r / 100, priceFrom: 2, lost: lost / 100, lostFrom: 5 }])),
      });
      return [
        { id: 'high', name: `Raise fees ${v.high}%`, plan: rise(v.high, v.highLost) },
        { id: 'low', name: `Raise fees ${v.low}%`, plan: rise(v.low, v.lowLost) },
      ];
    },
    none: 'Hold fees',
  },
];
export const decisionById = (id) => DECISIONS.find((d) => d.id === id);

/** An option's name inside a sentence: "if you accept 90-day terms". */
export const ifYou = (name) => `if you ${name.charAt(0).toLowerCase()}${name.slice(1)}`;
export const IfYou = (name) => `If you ${name.charAt(0).toLowerCase()}${name.slice(1)}`;
export const DECISION_DEFAULTS = Object.fromEntries(DECISIONS.map((d) => [d.id, d.defaults]));

const base = run();
// Cash below one month's costs is the line not to cross.
export const CASH_BUFFER = sum(base.costs.slice(0, 12), (v) => v) / 12;

const summarise = (id, name, result) => {
  const low = result.cash.reduce((a, v, t) => (v < a.value ? { value: v, t } : a), { value: Infinity, t: 0 });
  const below = result.cash.findIndex((v) => v < CASH_BUFFER);
  // The most cash it holds back against doing nothing, and the month from
  // which it has more cash than doing nothing, to the end
  const tied = result.cash.reduce((a, v, t) => (base.cash[t] - v > a.value ? { value: base.cash[t] - v, t } : a), { value: 0, t: null });
  let ahead = null;
  for (let t = SPAN - 1; t >= 0 && result.cash[t] >= base.cash[t] - 1; t -= 1) ahead = t;
  const profitTotal = sum(result.profit, (v) => v);
  return {
    id,
    name,
    ...result,
    profitTotal,
    profitChange: profitTotal - sum(base.profit, (v) => v),
    cashEnd: result.cash[SPAN - 1],
    cashChange: result.cash[SPAN - 1] - base.cash[SPAN - 1],
    low,
    below: below === -1 ? null : below,
    tied,
    ahead,
  };
};

/**
 * The options of one decision with the given inputs, against doing nothing:
 * cash and profit by month, two-year profit, lowest cash, and the month each
 * option pulls ahead on cash. `best` is the most profitable option that keeps
 * cash above one month's costs (doing nothing if none beats it);
 * `richest` the most profitable regardless of cash.
 */
export const decisionOutcome = (decisionId, inputs) => {
  const decision = decisionById(decisionId);
  const values = { ...decision.defaults, ...inputs };
  const none = summarise('none', decision.none, base);
  const options = decision.options(values).map((o) => summarise(o.id, o.name, run(o.plan)));
  const all = [none, ...options];
  const safe = all.filter((o) => o.below === null);
  const richest = all.reduce((a, b) => (b.profitTotal > a.profitTotal ? b : a));
  const best = (safe.length ? safe : all).reduce((a, b) => (b.profitTotal > a.profitTotal ? b : a));
  return { decision, values, none, options, all, best, richest, buffer: CASH_BUFFER, question: decision.question(values), when };
};
