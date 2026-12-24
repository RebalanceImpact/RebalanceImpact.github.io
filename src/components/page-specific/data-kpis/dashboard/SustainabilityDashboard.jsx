import { useState } from 'react';
import {
  LOCATIONS,
  BASE_YEAR,
  YEARS,
  TARGET_YEAR,
  MONTH_LABELS,
  MONTH_NAMES,
  COLORS,
  PALETTE,
  RATING_COLORS,
  HORIZONS,
  TARGETS,
  INITIATIVES,
  HAZARD_TYPES,
  RISK_LEVELS,
  CLIMATE_SITES,
  DEFAULT_SCENARIO,
  siteRating,
  select,
  sum,
  monthly,
  byLocation,
  scope1,
  totalEmissions,
  recordables,
  perMillionHours,
  costs,
  emissionsOutlook,
  gridOutlook,
  climateOutlook,
  initiativeSummary,
  lowestCostPlan,
  fuelOutlook,
  initiativesTouching,
  carbonExposure,
  eventsFor,
  fmt,
} from '../../../../data/demoDashboard';
import TrendChart from './TrendChart';
import ColumnChart from './ColumnChart';
import Donut from './Donut';
import LocationBars from './LocationBars';
import LocationSelect from './LocationSelect';
import Gauge from './Gauge';
import EventNote from './EventNote';
import ReductionPlan from './ReductionPlan';
import InitiativeSelect, { InitiativeChips } from './InitiativeSelect';
import InsightStrip from './InsightStrip';
import PlayBar from './PlayBar';
import ScenarioControls from './ScenarioControls';
import { Legend, Segmented, FilterChip, Toggle, Report } from './ui';
import { usePlayer } from './motion';
import { SCOPES, SOURCES, INCIDENT_TYPES, COST_PARTS, FUELS, scopeChanges, inSentence } from './series';
import { sustainabilityInsights, isApplied } from './insights';

const ALL_INITIATIVES = INITIATIVES.map((i) => i.id);
const RELEVANT = {
  emissions: INITIATIVES.filter((i) => i.scopes.length).map((i) => i.id),
  grid: initiativesTouching('grid'),
  carbon: initiativesTouching('exposure'),
  fuel: initiativesTouching('fuel'),
};
// Charts whose events show on each tab's month timeline.
const TAB_EVENTS = { ghg: ['ghg', 'fuel'], energy: ['energy', 'water'], safety: ['safety'], finance: [] };
const PRIOR = PALETTE.ochre;
// Earlier years on a monthly chart: the year before, then the one before that.
const PRIOR_COLORS = [PALETTE.ochre, PALETTE.grey];
const MINUS = '−';
const names = (items) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`);

const units = {
  tonnes: (v, short) => (short ? fmt.tonnes(v, true) : `${fmt.tonnes(v)} tCO₂e`),
  litres: (v, short) => {
    const kl = v / 1000;
    if (short) return kl >= 10 ? fmt.count(kl) : kl.toFixed(1).replace(/\.0$/, '');
    return `${kl >= 10 ? fmt.count(kl) : kl.toFixed(1)} kL`;
  },
  mwh: (v, short) => (short ? fmt.mwh(v) : `${fmt.mwh(v)} MWh`),
  kl: (v, short) => (short ? fmt.kl(v, true) : `${fmt.kl(v)} kL`),
  count: (v) => fmt.count(v),
  rand: (v, short) => fmt.rand(v, short),
};
const tonnes = (v) => fmt.tonnes(v);

const pctChange = (now, before) => (before ? ((now - before) / before) * 100 : 0);
const utilitySpend = (r) => costs.electricity(r) + costs.fuel(r) + costs.water(r);
const isTransition = (risk) => risk.type.startsWith('Transition');
const span = (e) => (e.end == null ? [e.index] : Array.from({ length: e.end - e.index + 1 }, (_, i) => e.index + i));

/** Two bars per location (e.g. now and 2030); clicking a row filters to that location. */
const PairBars = ({ rows, labels, colors, format, selected, onSelect }) => {
  const max = Math.max(...rows.flatMap((r) => [r.a, r.b]), 1);
  return (
    <>
      <Legend items={labels.map((name, i) => ({ name, color: colors[i] }))} shape="square" />
      <ul className="space-y-3">
        {rows.map((r) => (
          <li key={r.id}>
            <button
              type="button"
              onClick={() => onSelect(selected === r.id ? 'all' : r.id)}
              aria-pressed={selected === r.id}
              className={`-m-1 block w-full rounded-sm p-1 text-left transition-opacity duration-300 hover:bg-cream focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                selected !== 'all' && selected !== r.id ? 'opacity-40' : ''
              }`}
            >
              <span className="mb-1 flex items-center justify-between gap-2 text-sm">
                <span className="font-medium text-charcoal">{r.name}</span>
                <span className="text-xs text-charcoal-light tabular-nums">
                  {format(r.a)} → <span className="font-semibold text-charcoal">{format(r.b)}</span>
                </span>
              </span>
              {[r.a, r.b].map((v, i) => (
                <span
                  key={labels[i]}
                  className="mb-0.5 block h-2.5 rounded-r-[3px] transition-[width] duration-500 ease-ink"
                  style={{ width: `${(v / max) * 100}%`, backgroundColor: colors[i] }}
                />
              ))}
            </button>
          </li>
        ))}
      </ul>
    </>
  );
};

/**
 * Hazard ratings by location for the selected period, sampled from the grid.
 * A site button filters the location; a column header highlights that hazard.
 */
const HazardTable = ({ locations, hazard, period, onHazard, selected, onSelect }) => (
  <div className="overflow-x-auto">
    <table className="w-full min-w-[540px] text-sm">
      <thead>
        <tr className="border-b border-forest-deep/15 text-left text-xs text-charcoal-light">
          <th className="py-2 pr-3 font-medium">Site</th>
          {HAZARD_TYPES.map((h) => (
            <th key={h.id} className={`px-0.5 py-2 font-medium transition-colors ${hazard === h.id ? 'bg-sand-light' : ''}`}>
              <button
                type="button"
                onClick={() => onHazard(hazard === h.id ? null : h.id)}
                aria-pressed={hazard === h.id}
                className={`rounded-sm px-1.5 py-0.5 text-left hover:bg-sand-light focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  hazard === h.id ? 'font-semibold text-forest-deep' : ''
                }`}
              >
                {h.name}
              </button>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {locations.map((l) => (
          <tr
            key={l.id}
            className={`border-b border-forest-deep/5 transition-opacity duration-300 last:border-0 ${selected !== 'all' && selected !== l.id ? 'opacity-40' : ''}`}
          >
            <td className="py-2.5 pr-3">
              <button
                type="button"
                onClick={() => onSelect(selected === l.id ? 'all' : l.id)}
                aria-pressed={selected === l.id}
                className="rounded-sm text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span className="block font-medium text-charcoal underline decoration-forest-deep/20 underline-offset-2 hover:decoration-forest-deep">
                  {CLIMATE_SITES[l.id].site}
                </span>
                <span className="block text-xs text-charcoal-light">{l.name}</span>
              </button>
            </td>
            {HAZARD_TYPES.map((h) => {
              const rating = siteRating(l.id, h.id, period);
              const dim = hazard && hazard !== h.id;
              return (
                <td key={h.id} className={`px-1.5 py-2.5 transition-colors ${hazard === h.id ? 'bg-sand-light' : ''}`}>
                  <span
                    className={`inline-block rounded-sm px-2 py-0.5 text-xs font-semibold transition-opacity duration-300 ${rating >= 3 ? 'text-white' : 'text-charcoal'} ${dim ? 'opacity-35' : ''}`}
                    style={{ backgroundColor: RATING_COLORS[rating - 1] }}
                  >
                    {RISK_LEVELS[rating - 1]}
                  </span>
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

/**
 * Sustainability view. Year, month and location filters, chart clicks,
 * highlighted series, planned initiatives and the scenario are shared by
 * every tab. The insights at the top are computed from the same selection.
 * `onAction` reports interactions to the guide beside the dashboard.
 */
const SustainabilityDashboard = ({ tab, onAction = () => {} }) => {
  const [year, setYear] = useState(YEARS[YEARS.length - 1]);
  const [month, setMonth] = useState('all');
  const [location, setLocationState] = useState('all');
  const [initiatives, setInitiativesState] = useState(ALL_INITIATIVES);
  const [trendMode, setTrendModeState] = useState('monthly');
  const [financeView, setFinanceViewState] = useState('financial');
  const [highlights, setHighlights] = useState({});
  const [hazard, setHazard] = useState(null);
  const [period, setPeriod] = useState(TARGET_YEAR);
  const [scenario, setScenarioState] = useState(DEFAULT_SCENARIO);
  const [openNote, setOpenNote] = useState(null); // the event note open under a chart: { panel, id }
  const [priorYears, setPriorYears] = useState(false);
  const [fuelUnit, setFuelUnit] = useState('litres');
  const [fuelCompare, setFuelCompare] = useState('year');
  const [planGoal, setPlanGoalState] = useState('upfront');
  const player = usePlayer({ month, onStep: setMonth });

  // Setters report to the guide unless `track` is false (an insight applied them).
  const highlight = highlights[tab] ?? null;
  const setHighlight = (name, track = true) => {
    setHighlights((h) => ({ ...h, [tab]: name }));
    if (name && track) onAction('highlight');
  };
  const setLocation = (id, track = true) => {
    setLocationState(id);
    if (id !== 'all' && track) onAction('location');
  };
  const selectMonth = (i, track = true) => {
    player.pause();
    setMonth(i === null ? 'all' : i);
    if (i !== null && track) onAction('month');
  };
  const setTrendMode = (mode, track = true) => {
    setTrendModeState(mode);
    if (mode === 'yearly' && track) onAction('yearly');
  };
  const setInitiatives = (ids) => {
    setInitiativesState(ids);
    onAction('initiative');
  };
  const toggleInitiative = (id) => setInitiatives(initiatives.includes(id) ? initiatives.filter((i) => i !== id) : [...initiatives, id]);
  const setFinanceView = (view, track = true) => {
    setFinanceViewState(view);
    if (view === 'climate' && track) onAction('financeView');
  };
  const setScenario = (next, id) => {
    setScenarioState(next);
    onAction(id);
  };
  const togglePlay = () => {
    if (!player.playing) onAction('play');
    player.toggle();
  };
  const setPlanGoal = (goal) => {
    setPlanGoalState(goal);
    onAction('initiative');
  };
  // Event markers open a note under their chart; clicking the same one again closes it.
  const openEvent = (panel) => (e) => {
    setOpenNote((n) => (n && n.panel === panel && n.id === e.id ? null : { panel, id: e.id }));
    onAction('month');
  };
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
  const activeEvent = (panel) => (openNote && openNote.panel === panel ? openNote.id : null);
  const locationPicker = <LocationSelect value={location} onChange={setLocation} />;

  const state = { year, month, location, initiatives, scenario, financeView, period, highlight, trendMode, hazard, planGoal };
  const insights = sustainabilityInsights(tab, state).map((i) => ({ ...i, active: isApplied(i.action, state) }));
  const applyInsight = (action) => {
    const on = isApplied(action, state);
    if (action.type === 'location') setLocation(on ? 'all' : action.value, false);
    else if (action.type === 'highlight') setHighlight(on ? null : action.value, false);
    else if (action.type === 'month') selectMonth(on ? null : action.value, false);
    else if (action.type === 'trendMode') setTrendMode(on ? 'monthly' : action.value, false);
    else if (action.type === 'hazard') setHazard(on ? null : action.value);
    else if (action.type === 'financeView') {
      setFinanceView(action.value, false);
      if (action.hazard) setHazard(action.hazard);
      if (action.highlight) setHighlight(action.highlight, false);
    }
    onAction('insight');
  };

  const yearRows = select(year, location);
  const rows = select(year, location, month);
  const priorRows = select(year - 1, location, month);
  const allRows = select(year, 'all', month);
  const months = MONTH_LABELS.map((m, i) => ({ key: m, short: m, long: `${MONTH_NAMES[i]} ${year}` }));
  const selectedMonth = month === 'all' ? null : month;
  const placeLabel = location === 'all' ? 'All locations' : LOCATIONS.find((l) => l.id === location).name;
  const periodLabel = month === 'all' ? String(year) : `${MONTH_NAMES[month]} ${year}`;
  const against = month === 'all' ? String(year - 1) : `${MONTH_LABELS[month]} ${year - 1}`;
  const note = `${periodLabel} · ${placeLabel}`;
  const change = (now, before, better = 'lower') => (before ? { value: pctChange(now, before), better, against } : null);
  const summary = initiativeSummary(year, location, scenario);

  const series = (defs) => defs.map((d) => ({ id: d.name, name: d.name, color: d.color, values: monthly(yearRows, d.fn) }));
  const segments = (defs) => defs.map((d) => ({ name: d.name, color: d.color, value: sum(rows, d.fn) }));
  const locationRows = (defs) =>
    LOCATIONS.map((l, li) => ({
      ...l,
      segments: defs.map((d) => ({ name: d.name, color: d.color, value: byLocation(allRows, d.fn)[li] })),
    }));
  const seriesCard = (d, format, unit, total) => {
    const value = sum(rows, d.fn);
    return {
      id: d.name,
      label: d.name,
      color: d.color,
      value,
      format,
      context: total ? `${unit} · ${total ? Math.round((value / total) * 100) : 0}% of the total` : unit,
      change: change(value, sum(priorRows, d.fn), d.better),
      onSelect: () => setHighlight(highlight === d.name ? null : d.name),
      selected: highlight === d.name,
    };
  };

  const initiativePicker = <InitiativeSelect initiatives={summary} selected={initiatives} onChange={setInitiatives} />;
  const years = Array.from({ length: TARGET_YEAR - BASE_YEAR + 1 }, (_, i) => {
    const y = BASE_YEAR + i;
    return { key: String(y), short: String(y), long: y > year ? `${y} forecast` : String(y) };
  });
  // Clicking an actual year on a yearly chart moves the whole dashboard to that year.
  const selectYearIndex = (i) => {
    if (i !== null && YEARS.includes(BASE_YEAR + i)) setYear(BASE_YEAR + i);
  };

  // Month by month with the story's events marked (and, for emissions, the
  // previous years' totals on request), or actuals by year with a forecast to
  // the target year: by scope for emissions, as lines for grid electricity.
  const trendPanel = ({ title, defs, format, outlook, relevant, chart, priorToggle = false }) => {
    const modeToggle = outlook && (
      <Segmented
        label="Trend view"
        size="small"
        value={trendMode}
        onChange={setTrendMode}
        options={[
          { value: 'monthly', label: 'Monthly' },
          { value: 'yearly', label: 'Year on year' },
        ]}
      />
    );

    if (!outlook || trendMode === 'monthly') {
      const events = eventsFor(chart, year, location);
      const earlier = [year - 1, year - 2].filter((y) => y >= BASE_YEAR);
      const withPrior = priorToggle && priorYears;
      const focus = withPrior ? defs.find((d) => d.name === highlight) : null;
      let lines;
      let legendItems;
      let caption;
      if (!withPrior) {
        lines = series(defs);
        legendItems = lines;
        caption = highlight
          ? `The axis fits ${highlight} so its movement is easier to see. Click it again to show every series.`
          : 'Red markers are notes on what happened: click one to read it. Click a month to see it across the dashboard.';
      } else if (focus) {
        // One scope, this year against the years before
        const earlierLines = earlier.map((y, i) => ({
          id: `${focus.name}-${y}`,
          name: `${focus.name}, ${y}`,
          color: PRIOR_COLORS[i],
          dashed: true,
          thin: i > 0,
          selectable: false,
          values: monthly(select(y, location), focus.fn),
        }));
        lines = [{ id: focus.name, name: focus.name, color: focus.color, values: monthly(yearRows, focus.fn) }, ...earlierLines];
        legendItems = [...defs.map((d) => ({ ...d, id: d.name })), ...earlierLines];
        caption = `${focus.name} in ${names([year, ...earlier].map(String))}. Click it again to see every scope.`;
      } else {
        // Scopes stacked, so the top edge is the total, against the earlier years' totals
        const earlierLines = earlier.map((y, i) => ({
          id: `total-${y}`,
          name: `Total, ${y}`,
          color: PRIOR_COLORS[i],
          dashed: true,
          thin: i > 0,
          selectable: false,
          values: monthly(select(y, location), totalEmissions),
        }));
        lines = [...defs.map((d) => ({ id: d.name, name: d.name, color: d.color, stack: true, values: monthly(yearRows, d.fn) })), ...earlierLines];
        legendItems = lines;
        caption = `The scopes are stacked, so the top edge is the total for ${year}. The dashed lines are the totals for ${names(earlier.map(String))}. Click a scope to compare it alone.`;
      }
      return {
        id: 'trend',
        size: 'main',
        title,
        note: `${year} · ${placeLabel}`,
        actions: (
          <>
            {priorToggle && <Toggle label="Previous years" on={priorYears} onChange={setPriorYears} />}
            {modeToggle}
          </>
        ),
        body: (
          <>
            <Legend items={legendItems} selected={highlight} onSelect={setHighlight} />
            <TrendChart
              key={withPrior ? `prior-${focus ? 'focus' : 'stack'}` : 'monthly'}
              labels={months}
              series={lines}
              format={format}
              selected={selectedMonth}
              onSelect={selectMonth}
              highlight={withPrior ? null : highlight}
              zoom={!withPrior}
              fitted={Boolean(focus)}
              events={events}
              onEvent={openEvent('trend')}
              activeEvent={activeEvent('trend')}
              ariaLabel={`${title}, ${year}${withPrior ? ` against ${names(earlier.map(String))}` : ''}`}
            />
            {eventNote('trend', events)}
            <p className="mt-2 text-xs text-charcoal-light">{caption}</p>
          </>
        ),
      };
    }

    const pick = (field) => outlook.path.map((p) => p[field]);
    const actions = (
      <>
        {locationPicker}
        {modeToggle}
        {initiativePicker}
      </>
    );

    if (outlook.path[0].scopes) {
      // Emissions: each scope's actuals, then its forecast with the selected
      // initiatives, stacked; a selected scope shows alone with its own
      // no-further-action line.
      const focus = defs.find((d) => d.name === highlight) || null;
      const index = (d) => defs.indexOf(d);
      const valueAt = (p, d) => (p.year <= year ? p.scopes.actual[index(d)] : p.scopes.planned[index(d)]);
      const bands = (focus ? [focus] : defs).map((d) => ({ id: d.name, name: d.name, color: d.color, stack: true, values: outlook.path.map((p) => valueAt(p, d)) }));
      const included = outlook.initiatives > 0;
      const bauLine = {
        id: 'bau',
        name: focus ? `${focus.name}, no further action` : 'Total, no further action',
        color: PALETTE.ink,
        dotted: true,
        selectable: false,
        values: outlook.path.map((p) => (p.bau === null ? null : focus ? p.scopes.bau[index(focus)] : p.bau)),
      };
      const plan = lowestCostPlan(year, location, scenario, planGoal);
      const emitting = summary.filter((i) => i.applies && i.scopes.length).map((i) => i.id);
      const chosen = initiatives.filter((id) => emitting.includes(id));
      const planDiffers = !(chosen.length === plan.ids.length && chosen.every((id) => plan.ids.includes(id)));
      const extra = focus
        ? []
        : [
            { id: 'target', name: 'Target pathway', color: PALETTE.grey, dashed: true, thin: true, selectable: false, values: pick('target') },
            ...(planDiffers
              ? [
                  {
                    id: 'plan',
                    name: 'Cheapest plan to the target',
                    color: PALETTE.kaba,
                    dashed: true,
                    selectable: false,
                    values: emissionsOutlook(year, location, plan.ids).path.map((p) => p.planned),
                  },
                ]
              : []),
          ];
      const lines = [...bands, ...(included ? [bauLine] : []), ...extra];
      const legendItems = [...defs.map((d) => ({ ...d, stack: true })), ...(included ? [bauLine] : []), ...extra];
      const movers = focus
        ? summary.filter((i) => initiatives.includes(i.id) && i.applies && Math.abs(i.byScope[index(focus)]) >= 0.5).map((i) => inSentence(i.name))
        : [];
      const caption = !focus
        ? `Darker areas are actuals, lighter areas the forecast with the selected initiatives. Each initiative moves only the scopes it acts on. Click a scope to see it alone.${
            planDiffers ? ' The red dashed line is the cheapest plan that reaches the target.' : ''
          }`
        : movers.length
          ? `${focus.name} alone. Of the selected initiatives, ${names(movers)} ${movers.length === 1 ? 'changes' : 'change'} it; the dotted line is without them. Click it again to see every scope.`
          : `${focus.name} alone. None of the selected initiatives change it, so its forecast is the same either way. Click it again to see every scope.`;
      return {
        id: 'trend',
        size: 'main',
        title: `${title}, forecast to ${TARGET_YEAR}`,
        note: focus ? `${focus.name} · actuals and forecast` : 'Actuals and forecast by scope',
        actions,
        body: (
          <>
            <Legend items={legendItems} selected={highlight} onSelect={setHighlight} />
            <InitiativeChips initiatives={summary} selected={initiatives} relevant={relevant} />
            <TrendChart
              key={focus ? `yearly-${focus.name}` : 'yearly-scopes'}
              labels={years}
              series={lines}
              format={format}
              selected={year - BASE_YEAR}
              onSelect={selectYearIndex}
              forecastAfter={year - BASE_YEAR}
              ariaLabel={`${title}, actuals and forecast to ${TARGET_YEAR}`}
            />
            <p className="mt-2 text-xs text-charcoal-light">{caption}</p>
          </>
        ),
      };
    }

    const lines = [
      { id: 'actual', name: 'Actual', color: COLORS.first, values: pick('actual') },
      ...(outlook.initiatives
        ? [
            { id: 'bau', name: 'Forecast, no further action', color: PALETTE.celadon, dotted: true, values: pick('bau') },
            { id: 'planned', name: 'Forecast with initiatives', color: COLORS.first, dotted: true, values: pick('planned') },
          ]
        : [{ id: 'bau', name: 'Forecast', color: COLORS.first, dotted: true, values: pick('bau') }]),
      { id: 'target', name: 'Target pathway', color: PALETTE.grey, dashed: true, thin: true, values: pick('target') },
    ];

    return {
      id: 'trend',
      size: 'main',
      title: `${title}, forecast to ${TARGET_YEAR}`,
      note: 'Actuals and forecast',
      actions,
      body: (
        <>
          <Legend items={lines} />
          <InitiativeChips initiatives={summary} selected={initiatives} relevant={relevant} />
          <TrendChart
            key="yearly"
            labels={years}
            series={lines}
            format={format}
            fitted
            selected={year - BASE_YEAR}
            onSelect={selectYearIndex}
            ariaLabel={`Yearly actuals and forecast to ${TARGET_YEAR}`}
          />
        </>
      ),
    };
  };

  const compositionPanel = (title, defs, format, totalLabel) => ({
    id: 'composition',
    size: 'side',
    title,
    note,
    body: <Donut segments={segments(defs)} format={format} totalLabel={totalLabel} selected={highlight} onSelect={setHighlight} />,
  });

  const locationPanel = (title, defs, format) => ({
    id: 'locations',
    size: 'wide',
    title,
    note: `${periodLabel} · click a location to filter`,
    body: (
      <>
        <Legend items={segments(defs)} shape="square" selected={highlight} onSelect={setHighlight} />
        <LocationBars rows={locationRows(defs)} format={format} selected={location} onSelect={setLocation} highlight={highlight} />
      </>
    ),
  });

  const gaugePanel = (title, gauge, note = placeLabel, withLocation = false) => ({
    id: 'gauge',
    size: 'narrow',
    title,
    note,
    actions: withLocation ? locationPicker : null,
    body: <Gauge {...gauge} />,
  });

  const yearOnYearPanel = ({ id = 'yoy', title, fn, format, color = COLORS.first, events = [] }) => {
    const lines = [
      { id: 'prior', name: String(year - 1), color: PRIOR, values: monthly(select(year - 1, location), fn) },
      { id: 'current', name: String(year), color, values: monthly(yearRows, fn) },
    ];
    return {
      id,
      size: 'full',
      title,
      note: `${year} against ${year - 1} · ${placeLabel}`,
      body: (
        <>
          <Legend items={lines} />
          <TrendChart
            labels={months}
            series={lines}
            format={format}
            fitted
            height={180}
            selected={selectedMonth}
            onSelect={selectMonth}
            events={events}
            onEvent={openEvent(id)}
            activeEvent={activeEvent(id)}
            ariaLabel={`${title}, ${year} against ${year - 1}`}
          />
          {eventNote(id, events)}
        </>
      ),
    };
  };

  // Diesel and petrol by month, in litres or rand, against last year or the
  // month before, with what the selected initiatives would do to them.
  const fuelPanel = () => {
    const fnOf = (part) => part.fn[fuelUnit];
    const totalOf = (r) => sum(FUELS, (part) => fnOf(part)(r));
    const format = fuelUnit === 'litres' ? units.litres : units.rand;
    const columns = FUELS.map((part) => ({ id: part.name, name: part.name, color: part.color, values: monthly(yearRows, fnOf(part)) }));
    const totals = monthly(yearRows, totalOf);
    const lastYear = monthly(select(year - 1, location), totalOf);
    const december = sum(select(year - 1, location, 11), totalOf);
    const overlay =
      fuelCompare === 'year'
        ? { name: String(year - 1), color: PRIOR, values: lastYear, labels: MONTH_NAMES.map((m) => `${m} ${year - 1}`) }
        : {
            name: 'Month before',
            color: PRIOR,
            values: totals.map((_, i) => (i === 0 ? december : totals[i - 1])),
            labels: MONTH_NAMES.map((_, i) => (i === 0 ? `December ${year - 1}` : `${MONTH_NAMES[i - 1]} ${year}`)),
          };
    const events = eventsFor('fuel', year, location);

    // The period's figure and its change on the comparison, with the use that moved most
    const litres = sum(rows, (r) => r.fleetL + r.generatorL + r.petrolL);
    const spend = sum(rows, costs.fuel);
    const pick = (i) => (month === 'all' ? i : month);
    let comparison = '';
    if (month === 'all' && fuelCompare === 'month') {
      const jumps = totals.map((v, i) => ({ i, change: overlay.values[i] ? (v - overlay.values[i]) / overlay.values[i] : 0 }));
      const top = jumps.reduce((a, b) => (b.change > a.change ? b : a));
      comparison = ` The biggest rise on the month before was ${MONTH_NAMES[top.i]}, up ${Math.round(top.change * 100)}% on ${overlay.labels[top.i]}${
        events.some((e) => e.end != null && top.i >= e.index && top.i <= e.end) ? ', with generators running during load-shedding' : ''
      }.`;
    } else {
      const now = month === 'all' ? sum(totals, (v) => v) : totals[pick(0)];
      const before = month === 'all' ? sum(lastYear, (v) => v) : overlay.values[pick(0)];
      const label = month === 'all' ? String(year - 1) : overlay.labels[pick(0)];
      if (before) {
        const moves = FUELS.map((part) => {
          const fn = fnOf(part);
          const at = (y, m) => sum(select(y, location, m), fn);
          const b =
            month === 'all'
              ? at(year - 1, 'all')
              : fuelCompare === 'year'
                ? at(year - 1, month)
                : month === 0
                  ? at(year - 1, 11)
                  : at(year, month - 1);
          return { name: part.name, change: sum(rows, fn) - b };
        });
        const mover = moves.reduce((a, b) => (Math.abs(b.change) > Math.abs(a.change) ? b : a));
        const change = ((now - before) / before) * 100;
        comparison = ` ${change >= 0 ? 'Up' : 'Down'} ${Math.abs(change).toFixed(0)}% on ${label}, mostly ${inSentence(mover.name)} (${mover.change >= 0 ? '+' : MINUS}${format(
          Math.abs(mover.change)
        )}).`;
      }
    }

    const outlook = fuelOutlook(year, location, initiatives, scenario);
    const cutLitres = outlook.bauLitres - outlook.plannedLitres;
    const outlookText =
      cutLitres >= 1
        ? `By ${TARGET_YEAR}, the selected initiatives cut diesel and petrol use by ${Math.round((cutLitres / outlook.bauLitres) * 100)}% (${MINUS}${units.litres(
            cutLitres
          )} a year) and fuel spend by ${fmt.rand(outlook.bauCost - outlook.plannedCost)} a year, at the scenario’s fuel prices.`
        : `None of the selected initiatives change fuel use. ${names(
            summary.filter((i) => RELEVANT.fuel.includes(i.id) && i.applies).map((i) => inSentence(i.name))
          ).replace(/^./, (c) => c.toUpperCase())} would.`;

    return {
      id: 'fuel',
      size: 'full',
      title: 'Diesel and petrol',
      note: `${year} · ${placeLabel} · click a month to see it across the dashboard`,
      actions: (
        <>
          <Segmented
            label="Show"
            size="small"
            value={fuelUnit}
            onChange={setFuelUnit}
            options={[
              { value: 'litres', label: 'Litres' },
              { value: 'cost', label: 'Cost' },
            ]}
          />
          <Segmented
            label="Compare with"
            size="small"
            value={fuelCompare}
            onChange={setFuelCompare}
            options={[
              { value: 'year', label: `Same month ${year - 1}` },
              { value: 'month', label: 'Month before' },
            ]}
          />
        </>
      ),
      body: (
        <>
          <Legend items={[...columns.map((c) => ({ ...c, stack: true })), { name: fuelCompare === 'year' ? String(year - 1) : 'Month before', color: PRIOR, dashed: true }]} />
          <ColumnChart
            labels={months}
            series={columns}
            stacked
            overlay={overlay}
            format={format}
            height={220}
            selected={selectedMonth}
            onSelect={selectMonth}
            events={events}
            onEvent={openEvent('fuel')}
            activeEvent={activeEvent('fuel')}
            ariaLabel={`Diesel and petrol ${fuelUnit === 'litres' ? 'used' : 'spend'} by month, ${year}`}
          />
          {eventNote('fuel', events)}
          <p className="mt-3 text-sm text-charcoal">
            <span className="font-semibold">
              {periodLabel}: {units.litres(litres)}, {fmt.rand(spend)}.
            </span>
            {comparison}
          </p>
          <div className="mt-3 border-t border-forest-deep/10 pt-3">
            <InitiativeChips initiatives={summary} selected={initiatives} relevant={RELEVANT.fuel} />
            <p className="-mt-1 text-xs text-charcoal-light">{outlookText}</p>
          </div>
        </>
      ),
    };
  };

  const renderGhg = () => {
    const o = emissionsOutlook(year, location, initiatives);
    const total = sum(rows, totalEmissions);
    const plan = lowestCostPlan(year, location, scenario, planGoal);
    const end = o.path[o.path.length - 1];
    const combined = {
      byScope: end.scopes.planned.map((v, i) => v - end.scopes.bau[i]),
      cut: o.bau - o.projected,
      projected: o.projected,
      target: o.target,
      onTrack: o.onTrack,
    };
    const keepWater = initiatives.filter((id) => !RELEVANT.emissions.includes(id));
    return (
      <Report
        cards={[
          {
            id: 'total',
            hero: true,
            label: 'Total emissions',
            value: total,
            format: tonnes,
            context: `tCO₂e · ${periodLabel}`,
            change: change(total, sum(priorRows, totalEmissions)),
            spark: { values: monthly(yearRows, totalEmissions), selected: selectedMonth, label: `Emissions by month, ${year}` },
          },
          ...SCOPES.map((d) => seriesCard(d, tonnes, 'tCO₂e', total)),
          { id: 'forecast', label: `${TARGET_YEAR} forecast`, value: o.projected, format: tonnes, context: `tCO₂e · target ${fmt.tonnes(o.target)}`, status: o.onTrack },
        ]}
        panels={[
          trendPanel({ title: 'Emissions by scope', defs: SCOPES, format: units.tonnes, outlook: o, relevant: RELEVANT.emissions, chart: 'ghg', priorToggle: true }),
          compositionPanel('Composition', SCOPES, tonnes, 'tCO₂e'),
          locationPanel('Emissions by location', SCOPES, units.tonnes),
          gaugePanel(
            `${TARGET_YEAR} forecast against target`,
            {
              value: o.projected,
              target: o.target,
              max: Math.max(o.base, o.projected),
              format: tonnes,
              caption: `${TARGET_YEAR} forecast, tCO₂e`,
            },
            `Target: ${Math.round(TARGETS.emissionsCut * 100)}% below ${BASE_YEAR}`,
            true
          ),
          {
            id: 'plan',
            size: 'full',
            title: 'Reduction plan by scope',
            note: `A year by ${TARGET_YEAR} · ${placeLabel}`,
            actions: locationPicker,
            body: (
              <ReductionPlan
                summary={summary}
                selected={initiatives}
                onToggle={toggleInitiative}
                onApply={(ids) => setInitiatives([...ids, ...keepWater])}
                plan={plan}
                goal={planGoal}
                onGoal={setPlanGoal}
                combined={combined}
                placeLabel={placeLabel}
              />
            ),
          },
          fuelPanel(),
        ]}
      />
    );
  };

  const renderEnergy = () => {
    const g = gridOutlook(year, location, initiatives);
    const grid = sum(rows, 'gridKwh');
    const used = (r) => sum(r, (x) => x.gridKwh + x.solarKwh + x.generatorKwh);
    const solarShare = used(rows) ? (sum(rows, 'solarKwh') / used(rows)) * 100 : 0;
    const priorSolarShare = used(priorRows) ? (sum(priorRows, 'solarKwh') / used(priorRows)) * 100 : 0;
    const water = sum(rows, 'waterKl');
    return (
      <Report
        cards={[
          {
            id: 'grid',
            hero: true,
            label: 'Grid electricity',
            value: grid,
            format: (v) => fmt.mwh(v),
            context: `MWh · ${periodLabel}`,
            change: change(grid, sum(priorRows, 'gridKwh')),
            spark: { values: monthly(yearRows, 'gridKwh'), selected: selectedMonth, label: `Grid electricity by month, ${year}` },
          },
          {
            id: 'solar',
            label: 'Solar share',
            value: solarShare,
            format: (v) => fmt.pct(v),
            context: `Of electricity · ${periodLabel}`,
            change: priorSolarShare || solarShare ? { value: solarShare - priorSolarShare, unit: 'pts', better: 'higher', against } : null,
          },
          seriesCard(SOURCES[2], (v) => fmt.mwh(v), 'MWh', 0),
          { id: 'water', label: 'Water use', value: water, format: (v) => fmt.kl(v), context: `kL · ${periodLabel}`, change: change(water, sum(priorRows, 'waterKl')) },
          { id: 'forecast', label: `${TARGET_YEAR} grid forecast`, value: g.projected, format: (v) => fmt.mwh(v), context: `MWh · target ${fmt.mwh(g.target)}`, status: g.onTrack },
        ]}
        panels={[
          trendPanel({ title: 'Electricity by source', defs: SOURCES, format: units.mwh, outlook: g, relevant: RELEVANT.grid, chart: 'energy' }),
          compositionPanel('Energy mix', SOURCES, (v) => fmt.mwh(v), 'MWh'),
          locationPanel('Electricity by location', SOURCES, units.mwh),
          gaugePanel(
            `${TARGET_YEAR} grid forecast against target`,
            {
              value: g.projected,
              target: g.target,
              max: Math.max(g.base, g.projected),
              format: (v) => fmt.mwh(v),
              caption: `${TARGET_YEAR} grid forecast, MWh`,
            },
            `Target: ${Math.round(TARGETS.gridCut * 100)}% below ${BASE_YEAR}`,
            true
          ),
          yearOnYearPanel({ title: 'Water use by month', fn: 'waterKl', format: units.kl, color: PALETTE.asagi, events: eventsFor('water', year, location) }),
        ]}
      />
    );
  };

  const renderSafety = () => {
    const trifr = perMillionHours(rows, recordables);
    const priorTrifr = perMillionHours(priorRows, recordables);
    const count = sum(rows, recordables);
    const rateCard = (id, label, fn) => {
      const v = perMillionHours(rows, fn);
      return { id, label, value: v, format: (x) => fmt.rate(x), context: `Per million hours · ${periodLabel}`, change: change(v, perMillionHours(priorRows, fn)) };
    };
    return (
      <Report
        cards={[
          {
            id: 'trifr',
            hero: true,
            label: 'TRIFR',
            value: trifr,
            format: (v) => fmt.rate(v),
            context: `Recordable incidents per million hours · ${periodLabel}`,
            change: change(trifr, priorTrifr),
            spark: { values: monthly(yearRows, recordables), selected: selectedMonth, label: `Recordable incidents by month, ${year}` },
          },
          { id: 'count', label: 'Recordable incidents', value: count, format: (v) => fmt.count(v), context: periodLabel, change: change(count, sum(priorRows, recordables)) },
          rateCard('ltifr', 'LTIFR', 'lti'),
          rateCard('sifr', 'SIFR', 'serious'),
          { id: 'target', label: 'TRIFR target', text: String(TARGETS.trifr), context: `At or below, ${periodLabel}`, status: trifr <= TARGETS.trifr },
        ]}
        panels={[
          trendPanel({ title: 'Incidents by type', defs: INCIDENT_TYPES, format: units.count, chart: 'safety' }),
          compositionPanel('Composition', INCIDENT_TYPES, (v) => fmt.count(v), 'incidents'),
          locationPanel('Incidents by location', INCIDENT_TYPES, units.count),
          gaugePanel('TRIFR against target', {
            value: trifr,
            target: TARGETS.trifr,
            max: Math.max(priorTrifr, trifr, TARGETS.trifr) * 1.2,
            format: (v) => fmt.rate(v),
            caption: `TRIFR, ${periodLabel}`,
          }),
          yearOnYearPanel({ title: 'Recordable incidents by month', fn: recordables, format: units.count }),
        ]}
      />
    );
  };

  const renderFinance = () => {
    const climate = climateOutlook(year, location, initiatives, scenario);
    const spend = sum(rows, utilitySpend);
    const carbonTax = sum(rows, costs.carbonTax);
    // The selected initiatives together, so overlapping savings count once
    const emissions = emissionsOutlook(year, location, initiatives);
    const avoided = emissions.bau - emissions.projected;
    const siteIds = location === 'all' ? LOCATIONS.map((l) => l.id) : [location];
    const carbonRow = climate.risks.find((r) => r.id === 'carbon');
    const electricityRow = climate.risks.find((r) => r.id === 'electricity');

    // One stacked area per cost (only those that apply to the location), with
    // the no-further-action total on top when initiatives are included.
    // Selecting a cost narrows the chart, cards and location bars to it.
    const costParts = COST_PARTS.filter((c) => climate.points.some((p) => p.parts[c.risk] > 0));
    const focus = costParts.find((c) => c.name === highlight) || null;
    const focusRow = focus ? climate.risks.find((r) => r.id === focus.risk) : null;
    const toggleCost = (risk) => {
      const part = costParts.find((c) => c.risk === risk);
      if (part) setHighlight(highlight === part.name ? null : part.name);
    };
    const bauLine = {
      id: 'bau',
      name: focus ? `${focus.name}, no further action` : 'Total, no further action',
      color: PALETTE.ink,
      dotted: true,
      selectable: false,
      values: climate.points.map((p) => (p.bau === null ? null : focus ? p.bauParts[focus.risk] : p.bau)),
    };
    const outlookLines = [
      ...(focus ? [focus] : costParts).map((c) => ({
        id: c.name,
        name: c.name,
        color: c.color,
        stack: true,
        values: climate.points.map((p) => p.parts[c.risk]),
      })),
      ...(initiatives.length ? [bauLine] : []),
    ];
    const legendItems = [...costParts.map((c) => ({ ...c, stack: true })), ...(initiatives.length ? [bauLine] : [])];

    const outlookPanel = {
      id: 'outlook',
      size: 'main',
      title: `Climate-related costs to ${TARGET_YEAR}`,
      note: focus ? `${focus.name} · actuals and forecast` : 'Actuals and forecast by cost',
      actions: (
        <>
          {locationPicker}
          {initiativePicker}
        </>
      ),
      body: (
        <>
          <Legend items={legendItems} selected={highlight} onSelect={setHighlight} />
          <InitiativeChips initiatives={summary} selected={initiatives} relevant={focus ? focus.initiatives : undefined} />
          <TrendChart
            key={focus ? focus.risk : 'all'}
            labels={years}
            series={outlookLines}
            format={units.rand}
            selected={year - BASE_YEAR}
            onSelect={selectYearIndex}
            forecastAfter={year - BASE_YEAR}
            ariaLabel={`Climate-related costs${focus ? `, ${focus.name.toLowerCase()} only` : ' by type'}, actual and forecast to ${TARGET_YEAR}`}
          />
          <p className="mt-2 text-xs text-charcoal-light">
            {!focus
              ? 'Lighter areas are the forecast with the selected initiatives. Hover a year to see each cost’s share, or click a cost to see it on its own.'
              : focus.initiatives.some((id) => initiatives.includes(id))
                ? `Showing ${focus.name.toLowerCase()} only: its forecast with the initiatives that reduce it, and the dotted line without them. Click it again to see all costs.`
                : `Showing ${focus.name.toLowerCase()} only. None of the selected initiatives reduce it, so its forecast is the same either way. Click it again to see all costs.`}
          </p>
        </>
      ),
    };

    const riskPanel = {
      id: 'risks',
      size: 'main',
      title: 'Climate-related risks',
      note: `Yearly cost · ${placeLabel}`,
      body: (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[500px] text-sm">
            <thead>
              <tr className="border-b border-forest-deep/15 text-left text-xs text-charcoal-light">
                <th className="py-2 pr-4 font-medium">Risk</th>
                <th className="py-2 pr-4 font-medium">Time horizon</th>
                <th className="py-2 pr-4 text-right font-medium">{year}</th>
                <th className="py-2 pr-4 text-right font-medium">{TARGET_YEAR}</th>
                <th className="py-2 text-right font-medium">With initiatives</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {climate.risks.map((r) => {
                const part = COST_PARTS.find((c) => c.risk === r.id);
                return (
                  <tr
                    key={r.id}
                    className={`border-b border-forest-deep/5 transition-[opacity,background-color] duration-300 last:border-0 ${
                      focus && focus.risk === r.id ? 'bg-sand-light/60' : ''
                    } ${focus && focus.risk !== r.id ? 'opacity-40' : ''}`}
                  >
                    <td className="py-2.5 pr-4">
                      <button
                        type="button"
                        onClick={() => toggleCost(r.id)}
                        aria-pressed={Boolean(focus && focus.risk === r.id)}
                        className="flex items-center gap-2 rounded-sm text-left font-medium text-charcoal focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        <span className="h-2.5 w-2.5 flex-shrink-0 rounded-[2px]" style={{ backgroundColor: part.color }} aria-hidden="true" />
                        <span className="underline decoration-forest-deep/20 underline-offset-2 hover:decoration-forest-deep">{r.name}</span>
                      </button>
                      <div className="pl-[18px] text-xs text-charcoal-light">{r.type}</div>
                    </td>
                    <td className="py-2.5 pr-4">
                      <span
                        className={`inline-block whitespace-nowrap rounded-sm px-2 py-0.5 text-xs font-semibold ${HORIZONS[r.horizon].dark ? 'text-white' : 'text-charcoal'}`}
                        style={{ backgroundColor: HORIZONS[r.horizon].color }}
                      >
                        {HORIZONS[r.horizon].name}
                      </span>
                    </td>
                    <td className="py-2.5 pr-4 text-right text-charcoal-light">{fmt.rand(r.now)}</td>
                    <td className="py-2.5 pr-4 text-right font-semibold text-charcoal">{fmt.rand(r.planned)}</td>
                    <td className="py-2.5 text-right">
                      {r.lower >= 0.005 ? (
                        <span className="text-xs font-semibold text-forest">{Math.round(r.lower * 100)}% lower</span>
                      ) : (
                        <span className="text-xs text-charcoal-light">No change</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p className="mt-2 text-xs text-charcoal-light">{Object.values(HORIZONS).map((h) => `${h.name}: ${h.span}`).join(' · ')}</p>
        </div>
      ),
    };

    const planPanel = {
      id: 'plan',
      size: 'side',
      title: 'Transition plan',
      note: 'Click an initiative to include or exclude it',
      body: (
        <ul className="space-y-1.5">
          {summary.map((i) => {
            const on = initiatives.includes(i.id);
            return (
              <li key={i.id}>
                <button
                  type="button"
                  onClick={() => toggleInitiative(i.id)}
                  disabled={!i.applies}
                  aria-pressed={on}
                  className={`relative w-full rounded-sm border p-2.5 pl-3.5 text-left transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    on ? 'border-forest-deep/20 bg-cream' : 'border-forest-deep/10 opacity-60 hover:opacity-100'
                  }`}
                >
                  <span className={`absolute inset-y-0 left-0 w-0.5 transition-colors ${on ? 'bg-forest' : 'bg-transparent'}`} aria-hidden="true" />
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-charcoal">{i.name}</span>
                    <span className={`text-[11px] font-semibold ${on ? 'text-forest' : 'text-charcoal-light'}`}>{on ? 'Included' : 'Not included'}</span>
                  </span>
                  <span className="mt-0.5 block text-xs text-charcoal-light tabular-nums">
                    {i.applies ? i.where : 'Not at this location'}
                    {i.applies && i.saving > 0 && ` · saves ${fmt.rand(i.saving)} a year`}
                    {i.applies && i.payback && ` · ${i.payback.toFixed(1)}-year payback`}
                  </span>
                  {i.applies && (
                    <span className="mt-0.5 flex flex-wrap gap-x-2 text-xs tabular-nums">
                      {scopeChanges(i).map((c) => (
                        <span key={c.scope} className={`font-semibold ${c.v < 0 ? 'text-forest' : 'text-accent'}`}>
                          {c.text}
                        </span>
                      ))}
                      {!i.scopes.length && <span className="text-charcoal-light">Water and drought costs only</span>}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      ),
    };

    const exposureRows = LOCATIONS.map((l) => {
      const risks = climateOutlook(year, l.id, initiatives, scenario).risks;
      return {
        ...l,
        segments: focus
          ? [{ name: focus.name, color: focus.color, value: risks.find((r) => r.id === focus.risk)?.planned ?? 0 }]
          : [
              { name: 'Transition risk', color: COLORS.first, value: sum(risks.filter(isTransition), 'planned') },
              { name: 'Physical risk', color: COLORS.third, value: sum(risks.filter((r) => !isTransition(r)), 'planned') },
            ],
      };
    });
    const exposurePanel = {
      id: 'exposure',
      size: 'side',
      title: `Cost exposure by location, ${TARGET_YEAR}`,
      note: focus ? focus.name : 'Click a location to filter',
      body: (
        <>
          <Legend items={exposureRows[0].segments} shape="square" />
          <LocationBars rows={exposureRows} format={units.rand} selected={location} onSelect={setLocation} />
        </>
      ),
    };

    // Climate risk in its own terms: hazards, heat and emissions, not rand.
    const exposure = carbonExposure(year, initiatives);
    const sites = LOCATIONS.filter((l) => siteIds.includes(l.id));
    const highRisk = sites.filter((l) => siteRating(l.id, 'overall', period) >= 3).length;
    const hotNow = sites.reduce((t, l) => t + CLIMATE_SITES[l.id].hotDays[0], 0) / sites.length;
    const hot2030 = sites.reduce((t, l) => t + CLIMATE_SITES[l.id].hotDays[1], 0) / sites.length;
    const stressedWater = sum(rows.filter((r) => siteRating(r.location, 'water', period) >= 3), 'waterKl');
    const used = sum(rows, (r) => r.gridKwh + r.solarKwh + r.generatorKwh);
    const periodText = period === 'now' ? 'now' : `by ${period}`;
    const totals = climate.points.map((p) => (focus ? p.parts[focus.risk] : p.actual ?? p.planned));

    if (financeView === 'financial') {
      return (
        <Report
          cards={[
            {
              id: 'exposure',
              hero: true,
              label: `Climate-related costs, ${TARGET_YEAR}`,
              value: focusRow ? focusRow.planned : climate.total2030,
              format: (v) => fmt.rand(v),
              context: `${focus ? `${focus.name} · ` : ''}R a year with the selected initiatives`,
              change: { value: -(focusRow ? focusRow.lower : climate.lower2030) * 100, better: 'lower', against: 'no further action' },
              spark: { values: totals, selected: year - BASE_YEAR, label: `Climate-related costs by year to ${TARGET_YEAR}` },
            },
            { id: 'spend', label: 'Utility & fuel spend', value: spend, format: (v) => fmt.rand(v), context: `R · ${periodLabel}`, change: change(spend, sum(priorRows, utilitySpend)) },
            { id: 'tax', label: 'Carbon tax, estimated', value: carbonTax, format: (v) => fmt.rand(v), context: `R · ${periodLabel}`, change: change(carbonTax, sum(priorRows, costs.carbonTax)) },
            {
              id: 'tax2030',
              label: `Carbon tax, ${TARGET_YEAR}`,
              value: carbonRow.planned,
              format: (v) => fmt.rand(v),
              context: `R a year at R${fmt.count(scenario.carbonPrice)} per tCO₂e (scenario)`,
            },
            { id: 'avoided', label: 'Emissions avoided', value: avoided, format: (v) => fmt.count(v), context: `tCO₂e a year by ${TARGET_YEAR}, overlaps counted once` },
          ]}
          before={
            <ScenarioControls scenario={scenario} onChange={setScenario} carbonTax2030={carbonRow.planned} electricity2030={electricityRow.planned} />
          }
          panels={[outlookPanel, planPanel, riskPanel, exposurePanel]}
        />
      );
    }

    return (
      <Report
        cards={[
          {
            id: 'sites',
            hero: true,
            label: 'Sites at high risk',
            text: `${highRisk} of ${sites.length}`,
            context: `Rated high or very high for at least one hazard ${periodText}`,
          },
          {
            id: 'heat',
            label: 'Days above 30°C',
            value: hot2030,
            format: (v) => String(Math.round(v)),
            context: `Average per site by ${TARGET_YEAR}`,
            change: { value: pctChange(hot2030, hotNow), better: 'lower', against: 'now' },
          },
          { id: 'water', label: 'Water in stressed areas', value: stressedWater, format: (v) => fmt.kl(v), context: `kL · ${periodLabel}, high stress ${periodText}` },
          { id: 'scope1', label: 'Emissions under carbon tax', value: sum(rows, scope1), format: tonnes, context: `Scope 1 tCO₂e · ${periodLabel}` },
          { id: 'grid', label: 'Grid dependence', value: used ? (sum(rows, 'gridKwh') / used) * 100 : 0, format: (v) => fmt.pct(v), context: `Of electricity · ${periodLabel}` },
        ]}
        panels={[
          {
            id: 'hazards',
            size: 'full',
            title: 'Site hazard ratings',
            note: `${period === 'now' ? 'Now' : `By ${TARGET_YEAR}`} · click a hazard to highlight it, or a site to filter`,
            actions: (
              <Segmented
                label="Period"
                size="small"
                value={period}
                onChange={setPeriod}
                options={[
                  { value: 'now', label: 'Now' },
                  { value: TARGET_YEAR, label: String(TARGET_YEAR) },
                ]}
              />
            ),
            body: <HazardTable locations={LOCATIONS} hazard={hazard} period={period} onHazard={setHazard} selected={location} onSelect={setLocation} />,
          },
          {
            id: 'heat',
            size: 'narrow',
            title: 'Days above 30°C',
            note: `Now and by ${TARGET_YEAR}`,
            body: (
              <PairBars
                rows={LOCATIONS.map((l) => ({ id: l.id, name: CLIMATE_SITES[l.id].site, a: CLIMATE_SITES[l.id].hotDays[0], b: CLIMATE_SITES[l.id].hotDays[1] }))}
                labels={['Now', `${TARGET_YEAR} projection`]}
                colors={[PALETTE.ochre, PALETTE.bengara]}
                format={(v) => `${v} days`}
                selected={location}
                onSelect={setLocation}
              />
            ),
          },
          {
            id: 'carbon',
            size: 'wide',
            title: 'Emissions exposed to carbon pricing',
            note: `Scope 1 and 2 · ${year} and ${TARGET_YEAR}`,
            body: (
              <>
                <InitiativeChips initiatives={summary} selected={initiatives} relevant={RELEVANT.carbon} />
                <PairBars
                  rows={exposure.map((l) => ({ id: l.id, name: l.name, a: l.now, b: l.planned }))}
                  labels={[`${year}`, `${TARGET_YEAR} with initiatives`]}
                  colors={[PALETTE.celadon, PALETTE.pine]}
                  format={(v) => `${fmt.tonnes(v, true)} t`}
                  selected={location}
                  onSelect={setLocation}
                />
              </>
            ),
          },
        ]}
      />
    );
  };

  const views = { ghg: renderGhg, energy: renderEnergy, safety: renderSafety, finance: renderFinance };
  const marks = [...new Set(TAB_EVENTS[tab].flatMap((chart) => eventsFor(chart, year, location)).flatMap(span))];

  return (
    <div className="@container space-y-5">
      <InsightStrip insights={insights} onApply={applyInsight} quiet={player.playing} />
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Segmented label="Year" value={year} onChange={setYear} options={YEARS.map((y) => ({ value: y, label: String(y) }))} />
          <Segmented
            label="Location"
            value={location}
            onChange={setLocation}
            options={[{ value: 'all', label: 'All locations' }, ...LOCATIONS.map((l) => ({ value: l.id, label: l.name }))]}
          />
          {tab === 'finance' && (
            <Segmented
              label="Show"
              value={financeView}
              onChange={setFinanceView}
              options={[
                { value: 'financial', label: 'Financial Quantification' },
                { value: 'climate', label: 'Climate Risk' },
              ]}
            />
          )}
          {highlight && <FilterChip label={`Highlight: ${highlight}`} onClear={() => setHighlight(null)} />}
        </div>
        <PlayBar year={year} month={month} onSelect={selectMonth} playing={player.playing} onToggle={togglePlay} marks={marks} />
      </div>
      <div key={tab === 'finance' ? `finance-${financeView}` : tab} className="animate-fade-in">
        {views[tab]()}
      </div>
    </div>
  );
};

export default SustainabilityDashboard;
