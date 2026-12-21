import { useState } from 'react';
import { MONTH_LABELS, MONTH_NAMES, COLORS, PALETTE, sum, monthly, fmt } from '../../../../data/demoDashboard';
import {
  BUSINESS_YEARS,
  BUSINESS_TARGETS,
  CLIENTS,
  EXPENSES,
  selectBusiness,
  ledgerFor,
  periodEnd,
  debtorDays,
  clientTotals,
  businessEventsFor,
} from '../../../../data/businessDashboard';
import { DECISION_DEFAULTS, decisionOutcome } from '../../../../data/businessDecisions';
import TrendChart from './TrendChart';
import ColumnChart from './ColumnChart';
import Donut from './Donut';
import LocationBars from './LocationBars';
import Gauge from './Gauge';
import AccountSummary from './AccountSummary';
import DecisionPlanner from './DecisionPlanner';
import EventNote from './EventNote';
import LedgerTable from './LedgerTable';
import InsightStrip from './InsightStrip';
import PlayBar from './PlayBar';
import { Legend, Segmented, FilterChip, Report } from './ui';
import { usePlayer } from './motion';
import { CLIENT_COLORS, EXPENSE_COLORS, AGEING_COLORS } from './series';
import { businessInsights, isApplied } from './insights';

const PRIOR = PALETTE.ochre;
const rand = (v, short) => fmt.rand(v, short);
const money = (v) => fmt.rand(v);
const partiesOf = (client) => client.parties || [client.name];
const clientOfParty = (party) => CLIENTS.find((c) => partiesOf(c).includes(party));
const expenseOfAccount = (account) => EXPENSES.find((e) => e.name === account);
const costOf = (id) => (r) => r.expenses[id];
const pctChange = (now, before) => (before ? ((now - before) / before) * 100 : 0);
const TAB_EVENTS = { overview: ['revenue'], cash: ['cash', 'bank'], decisions: [] };

/**
 * Business view: profit, cash and receivables from the general ledger, bank
 * feed and debtors ledger. The month filter, chart clicks and the client and
 * expense filters scope the cards, charts and ledger, and the insights at the
 * top follow the same selection. `onAction` reports interactions to the guide
 * beside the dashboard.
 */
const BusinessDashboard = ({ tab, onAction = () => {} }) => {
  const [year, setYear] = useState(BUSINESS_YEARS[BUSINESS_YEARS.length - 1]);
  const [month, setMonth] = useState('all');
  const [clientId, setClientIdState] = useState(null);
  const [expenseId, setExpenseIdState] = useState(null);
  const [openNote, setOpenNote] = useState(null); // the event note open under a chart: { panel, id }
  const [decisionId, setDecisionIdState] = useState('client');
  const [decisionValues, setDecisionValues] = useState(DECISION_DEFAULTS);
  const [focusOption, setFocusOptionState] = useState(null);
  const player = usePlayer({ month, onStep: setMonth });

  const selectMonth = (i, track = true) => {
    player.pause();
    setMonth(i === null ? 'all' : i);
    if (i !== null && track) onAction('month');
  };
  // The ledger filters by client or by expense account, so one replaces the other.
  const setClientId = (id, track = true) => {
    setClientIdState(id);
    if (id) {
      setExpenseIdState(null);
      if (track) onAction('client');
    }
  };
  const setExpenseId = (id, track = true) => {
    setExpenseIdState(id);
    if (id) {
      setClientIdState(null);
      if (track) onAction('expense');
    }
  };
  const toggleExpense = (id) => setExpenseId(expenseId === id ? null : id);
  const togglePlay = () => {
    if (!player.playing) onAction('play');
    player.toggle();
  };
  const client = CLIENTS.find((c) => c.id === clientId) || null;
  const expense = EXPENSES.find((e) => e.id === expenseId) || null;

  // Decisions & Forecast: the decision, its numbers and the option in focus
  const setDecisionId = (id, track = true) => {
    setDecisionIdState(id);
    setFocusOptionState(null);
    if (track) onAction('decide');
  };
  const setDecisionValue = (key, value) => {
    setDecisionValues((v) => ({ ...v, [decisionId]: { ...v[decisionId], [key]: value } }));
    onAction('decide');
  };
  const setFocusOption = (id, track = true) => {
    setFocusOptionState(id);
    if (id && track) onAction('decide');
  };
  const outcome = tab === 'decisions' ? decisionOutcome(decisionId, decisionValues[decisionId]) : null;

  // Event markers open a note under their chart; clicking the same one again closes it.
  const openEvent = (panel) => (e) => {
    setOpenNote((n) => (n && n.panel === panel && n.id === e.id ? null : { panel, id: e.id }));
    onAction('month');
  };
  const activeEvent = (panel) => (openNote && openNote.panel === panel ? openNote.id : null);
  const eventNote = (panel, events) => {
    const e = openNote && openNote.panel === panel ? events.find((x) => x.id === openNote.id) : null;
    if (!e) return null;
    return (
      <EventNote
        event={e}
        playing={player.playing}
        onClose={() => setOpenNote(null)}
        onPlay={() => {
          onAction('play');
          player.play(e.index, e.end ?? MONTH_LABELS.length - 1);
        }}
        onShow={() => selectMonth(e.index)}
      />
    );
  };

  const state = { year, month, clientId, expenseId, decisionId, decisionValues, focus: focusOption };
  const insights = businessInsights(tab, state).map((i) => ({ ...i, active: isApplied(i.action, state) }));
  const applyInsight = (action) => {
    const on = isApplied(action, state);
    if (action.type === 'client') setClientId(on ? null : action.value, false);
    else if (action.type === 'expense') setExpenseId(on ? null : action.value, false);
    else if (action.type === 'month') selectMonth(on ? null : action.value, false);
    else if (action.type === 'option') setFocusOption(on ? null : action.value, false);
    else if (action.type === 'decision') setDecisionId(action.value, false);
    onAction('insight');
  };

  const rows = selectBusiness(year, month);
  const priorRows = selectBusiness(year - 1, month);
  const yearRows = selectBusiness(year);
  const end = periodEnd(year, month);
  const priorEnd = periodEnd(year - 1, month);
  const periodLabel = month === 'all' ? String(year) : `${MONTH_NAMES[month]} ${year}`;
  const against = month === 'all' ? String(year - 1) : `${MONTH_LABELS[month]} ${year - 1}`;
  const endLabel = `${MONTH_NAMES[month === 'all' ? 11 : month]} ${year}`;
  const months = MONTH_LABELS.map((m, i) => ({ key: m, short: m, long: `${MONTH_NAMES[i]} ${year}` }));
  const selectedMonth = month === 'all' ? null : month;
  const change = (now, before, better = 'higher', label = against) => (before ? { value: pctChange(now, before), better, against: label } : null);

  const lines = (defs) => defs.map((d) => ({ id: d.name, name: d.name, color: d.color, values: monthly(yearRows, d.fn) }));

  const renderOverview = () => {
    const revenue = sum(rows, 'revenue');
    const opex = sum(rows, 'opex');
    const ebitda = sum(rows, 'ebitda');
    const margin = revenue ? (ebitda / revenue) * 100 : 0;
    const priorRevenue = sum(priorRows, 'revenue');
    const priorMargin = priorRevenue ? (sum(priorRows, 'ebitda') / priorRevenue) * 100 : 0;
    const clients = clientTotals(rows).map((c, i) => ({ id: c.id, name: c.name, color: CLIENT_COLORS[i], value: c.value }));
    const costs = EXPENSES.map((e, i) => ({ id: e.id, name: e.name, color: EXPENSE_COLORS[i], value: sum(rows, costOf(e.id)) }));
    const trend = [
      ...lines([
        { name: 'Revenue', fn: 'revenue', color: COLORS.first },
        { name: 'Operating expenses', fn: 'opex', color: COLORS.third },
      ]),
      ...(expense
        ? [{ id: expense.id, name: expense.name, color: EXPENSE_COLORS[EXPENSES.indexOf(expense)], area: false, values: monthly(yearRows, costOf(expense.id)) }]
        : []),
    ];
    const ledger = ledgerFor(year, month).filter((l) => (client ? partiesOf(client).includes(l.party) : expense ? l.account === expense.name : true));
    const ledgerFilter = client ? client.name : expense ? expense.name : 'All transactions';

    const accounts = [
      {
        id: 'pl',
        label: 'Profit & Loss',
        total: sum(rows, 'profit'),
        lines: [
          { label: 'Revenue', value: revenue },
          ...EXPENSES.map((e) => ({
            label: e.name,
            value: -sum(rows, costOf(e.id)),
            active: e.id === expenseId,
            onSelect: () => toggleExpense(e.id),
          })),
          { label: 'EBITDA', value: ebitda, subtotal: true },
          { label: 'Depreciation', value: -sum(rows, 'depreciation') },
          { label: 'Net profit before tax', value: sum(rows, 'profit'), subtotal: true },
        ],
      },
      {
        id: 'bs',
        label: `Balance Sheet · ${endLabel}`,
        total: end.cashBalance + end.debtors - end.payables,
        lines: [
          { label: 'Bank', value: end.cashBalance },
          { label: 'Accounts receivable', value: end.debtors },
          { label: 'Accounts payable', value: -end.payables },
          { label: 'Net current assets', value: end.cashBalance + end.debtors - end.payables, subtotal: true },
        ],
      },
    ];

    return (
      <Report
        cards={[
          {
            id: 'revenue',
            hero: true,
            label: 'Revenue',
            value: revenue,
            format: money,
            context: `R · ${periodLabel}`,
            change: change(revenue, priorRevenue),
            spark: { values: monthly(yearRows, 'revenue'), selected: selectedMonth, label: `Revenue by month, ${year}` },
          },
          { id: 'opex', label: 'Operating expenses', value: opex, format: money, context: `R · ${periodLabel}`, change: change(opex, sum(priorRows, 'opex'), 'lower') },
          {
            id: 'ebitda',
            label: 'EBITDA',
            value: ebitda,
            format: money,
            context: `${fmt.pct(margin)} margin · ${periodLabel}`,
            change: priorMargin ? { value: margin - priorMargin, unit: 'pts', better: 'higher', against: `${fmt.pct(priorMargin)} in ${against}` } : null,
          },
          { id: 'cash', label: 'Cash in bank', value: end.cashBalance, format: money, context: `R · end of ${endLabel}`, change: change(end.cashBalance, priorEnd.cashBalance) },
          { id: 'debtors', label: 'Accounts receivable', value: end.debtors, format: money, context: `R · end of ${endLabel}`, change: change(end.debtors, priorEnd.debtors, 'lower') },
        ]}
        panels={[
          {
            id: 'trend',
            size: 'main',
            title: 'Revenue and operating expenses',
            note: `${year} · the gap between the two is EBITDA`,
            body: (
              <>
                <Legend items={trend} />
                <TrendChart
                  labels={months}
                  series={trend}
                  format={rand}
                  area="all"
                  height={240}
                  selected={selectedMonth}
                  onSelect={selectMonth}
                  events={businessEventsFor('revenue', year)}
                  onEvent={openEvent('trend')}
                  activeEvent={activeEvent('trend')}
                  ariaLabel={`Revenue and operating expenses by month, ${year}`}
                />
                {eventNote('trend', businessEventsFor('revenue', year))}
                <p className="mt-2 text-xs text-charcoal-light">
                  Red markers are notes on what happened: click one to read it. Click a month to see it across the dashboard.
                </p>
              </>
            ),
          },
          {
            id: 'clients',
            size: 'side',
            title: 'Revenue by client',
            note: `${periodLabel} · click a client to filter`,
            body: (
              <Donut
                segments={clients}
                format={money}
                totalLabel="revenue"
                selected={client ? client.name : null}
                onSelect={(name) => setClientId(name ? clients.find((c) => c.name === name).id : null)}
              />
            ),
          },
          {
            id: 'expenses',
            size: 'narrow',
            title: 'Operating expenses by type',
            note: `${periodLabel} · click a type to filter`,
            body: (
              <Donut
                segments={costs}
                format={money}
                totalLabel="opex"
                selected={expense ? expense.name : null}
                onSelect={(name) => setExpenseId(name ? costs.find((c) => c.name === name).id : null)}
              />
            ),
          },
          {
            id: 'accounts',
            size: 'wide',
            title: 'Account summary',
            note: periodLabel,
            body: <AccountSummary groups={accounts} format={money} onToggle={() => onAction('account')} />,
          },
          {
            id: 'ledger',
            size: 'full',
            title: 'General ledger transactions',
            note: `${periodLabel} · ${ledgerFilter}`,
            body: (
              <LedgerTable
                lines={ledger}
                onParty={(party) => {
                  const c = clientOfParty(party);
                  if (c) setClientId(clientId === c.id ? null : c.id);
                }}
                isClient={(party) => Boolean(clientOfParty(party))}
                onAccount={(account) => toggleExpense(expenseOfAccount(account).id)}
                isAccount={(account) => Boolean(expenseOfAccount(account))}
              />
            ),
          },
        ]}
      />
    );
  };

  const renderCash = () => {
    const flows = lines([
      { name: 'Cash in', fn: 'cashIn', color: COLORS.first },
      { name: 'Cash out', fn: 'cashOut', color: COLORS.third },
    ]);
    const ageing = [
      { name: 'Current', value: end.debtorsCurrent },
      { name: '30–60 days', value: end.debtors30 },
      { name: 'Over 60 days', value: end.debtors60 },
    ].map((s, i) => ({ ...s, color: AGEING_COLORS[i] }));
    const clientRows = CLIENTS.map((c) => {
      const d = end.clientDebtors[c.id];
      return {
        id: c.id,
        name: c.name,
        segments: [d.current, d.mid, d.late].map((value, i) => ({ name: ageing[i].name, color: AGEING_COLORS[i], value })),
      };
    });
    const dd = debtorDays(rows);
    const priorDd = debtorDays(priorRows);
    const yearOnYear = [
      { id: 'prior', name: String(year - 1), color: PRIOR, values: monthly(selectBusiness(year - 1), 'cashBalance') },
      { id: 'current', name: String(year), color: COLORS.first, values: monthly(yearRows, 'cashBalance') },
    ];
    const net = sum(rows, 'cashIn') - sum(rows, 'cashOut');
    const late = client ? end.clientDebtors[client.id].late : end.debtors60;
    const priorLate = client ? priorEnd.clientDebtors[client.id].late : priorEnd.debtors60;
    const overdue = client ? end.clientDebtors[client.id].mid + end.clientDebtors[client.id].late : end.debtors30 + end.debtors60;
    const priorOverdue = client ? priorEnd.clientDebtors[client.id].mid + priorEnd.clientDebtors[client.id].late : priorEnd.debtors30 + priorEnd.debtors60;
    const who = client ? client.name : 'All clients';

    return (
      <Report
        cards={[
          {
            id: 'cash',
            hero: true,
            label: 'Cash in bank',
            value: end.cashBalance,
            format: money,
            context: `R · end of ${endLabel}`,
            change: change(end.cashBalance, priorEnd.cashBalance),
            spark: { values: monthly(yearRows, 'cashBalance'), selected: selectedMonth, label: `Month-end bank balance, ${year}` },
          },
          { id: 'net', label: 'Net cash flow', value: net, format: money, context: `R in less out · ${periodLabel}` },
          {
            id: 'days',
            label: 'Debtor days',
            value: dd,
            format: (v) => v.toFixed(1),
            context: `Target ${BUSINESS_TARGETS.debtorDays} · ${periodLabel}`,
            status: dd <= BUSINESS_TARGETS.debtorDays,
          },
          { id: 'overdue', label: 'Overdue debtors', value: overdue, format: money, context: `R over 30 days · ${who}`, change: change(overdue, priorOverdue, 'lower') },
          { id: 'late', label: 'Over 60 days', value: late, format: money, context: `R · ${who}`, change: change(late, priorLate, 'lower') },
        ]}
        panels={[
          {
            id: 'flows',
            size: 'main',
            title: 'Cash in and cash out',
            note: `${year} · click a month to see it across the dashboard`,
            body: (
              <>
                <Legend items={flows} shape="square" />
                <ColumnChart
                  labels={months}
                  series={flows}
                  format={rand}
                  selected={selectedMonth}
                  onSelect={selectMonth}
                  events={businessEventsFor('cash', year)}
                  onEvent={openEvent('flows')}
                  activeEvent={activeEvent('flows')}
                  ariaLabel={`Cash in and cash out by month, ${year}`}
                />
                {eventNote('flows', businessEventsFor('cash', year))}
              </>
            ),
          },
          { id: 'ageing', size: 'side', title: 'Debtors ageing', note: `End of ${endLabel}`, body: <Donut segments={ageing} format={money} totalLabel="receivables" /> },
          {
            id: 'receivables',
            size: 'wide',
            title: 'Receivables by client',
            note: `End of ${endLabel} · click a client to filter`,
            body: (
              <>
                <Legend items={ageing} shape="square" />
                <LocationBars rows={clientRows} format={rand} selected={clientId || 'all'} onSelect={(id) => setClientId(id === 'all' ? null : id)} />
              </>
            ),
          },
          {
            id: 'gauge',
            size: 'narrow',
            title: 'Debtor days against target',
            note: periodLabel,
            body: (
              <Gauge
                value={dd}
                target={BUSINESS_TARGETS.debtorDays}
                max={Math.max(priorDd, dd, BUSINESS_TARGETS.debtorDays) * 1.2}
                format={(v) => v.toFixed(1)}
                caption="Debtor days"
              />
            ),
          },
          {
            id: 'bank',
            size: 'full',
            title: 'Month-end bank balance',
            note: `${year} against ${year - 1}`,
            body: (
              <>
                <Legend items={yearOnYear} />
                <TrendChart
                  labels={months}
                  series={yearOnYear}
                  format={rand}
                  area="all"
                  height={190}
                  selected={selectedMonth}
                  onSelect={selectMonth}
                  events={businessEventsFor('bank', year)}
                  onEvent={openEvent('bank')}
                  activeEvent={activeEvent('bank')}
                  ariaLabel={`Month-end bank balance, ${year} against ${year - 1}`}
                />
                {eventNote('bank', businessEventsFor('bank', year))}
              </>
            ),
          },
        ]}
      />
    );
  };

  const renderDecisions = () => (
    <DecisionPlanner outcome={outcome} onDecision={setDecisionId} onInput={setDecisionValue} focus={focusOption} onFocus={setFocusOption} />
  );

  const views = { overview: renderOverview, cash: renderCash, decisions: renderDecisions };
  const marks = [...new Set(TAB_EVENTS[tab].flatMap((chart) => businessEventsFor(chart, year)).map((e) => e.index))];

  return (
    <div className="@container space-y-5">
      <InsightStrip insights={insights} onApply={applyInsight} quiet={player.playing} />
      {/* The forecast starts after the records, so the year and months don't apply to it */}
      {tab !== 'decisions' && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <Segmented label="Year" value={year} onChange={setYear} options={BUSINESS_YEARS.map((y) => ({ value: y, label: String(y) }))} />
            {client && <FilterChip label={`Client: ${client.name}`} onClear={() => setClientId(null)} />}
            {expense && tab === 'overview' && <FilterChip label={`Expense: ${expense.name}`} onClear={() => setExpenseId(null)} />}
          </div>
          <PlayBar year={year} month={month} onSelect={selectMonth} playing={player.playing} onToggle={togglePlay} marks={marks} />
        </div>
      )}
      <div key={tab} className="animate-fade-in">
        {views[tab]()}
      </div>
    </div>
  );
};

export default BusinessDashboard;
