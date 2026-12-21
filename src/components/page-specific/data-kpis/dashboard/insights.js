/**
 * Insights shown at the top of each dashboard tab: three short findings
 * computed from the current selection, each a headline figure and a plain
 * sentence, with the interaction that shows the evidence (`action`).
 *
 * Insights describe the whole year or period, so the one a visitor clicks
 * stays put while its filter is applied and can be clicked again to undo it.
 */
import {
  LOCATIONS,
  MONTH_NAMES,
  TARGET_YEAR,
  TARGETS,
  EF,
  STORY,
  INITIATIVES,
  HAZARD_TYPES,
  HAZARDS,
  CLIMATE_SITES,
  siteRating,
  select,
  sum,
  monthly,
  totalEmissions,
  generatorEmissions,
  fleetEmissions,
  recordables,
  perMillionHours,
  emissionsOutlook,
  gridOutlook,
  climateOutlook,
  carbonExposure,
  lowestCostPlan,
  appliesAt,
  fmt,
} from '../../../../data/demoDashboard';
import { CLIENTS, EXPENSES, BUSINESS_TARGETS, BUSINESS_STORY, selectBusiness, periodEnd, debtorDays, clientTotals } from '../../../../data/businessDashboard';
import { DECISIONS, decisionOutcome, ifYou } from '../../../../data/businessDecisions';
import { SCOPES, SOURCES, INCIDENT_TYPES, COST_PARTS, INITIATIVE_PHRASES, INITIATIVE_SHORT, INITIATIVE_BRIEF, inSentence } from './series';

const ALL_INITIATIVES = INITIATIVES.map((i) => i.id);
const NUMBER_WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven'];

const pctChange = (now, before) => (before ? ((now - before) / before) * 100 : 0);
const share = (part, whole) => (whole ? Math.round((part / whole) * 100) : 0);
const when = (year, month) => (month === 'all' ? String(year) : `${MONTH_NAMES[month]} ${year}`);
const placeName = (id) => LOCATIONS.find((l) => l.id === id).name;
const possessive = (name) => (name.endsWith('s') ? `${name}'` : `${name}'s`);
const capitalise = (text) => text.charAt(0).toUpperCase() + text.slice(1);
const list = (items) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`);
const argmax = (items, fn) => items.reduce((a, b) => (fn(b) > fn(a) ? b : a));
const tonnes = (n) => `${fmt.count(n)} tCO₂e`;
const mwh = (kwh) => `${fmt.mwh(kwh)} MWh`;
const verb = (change, up = 'rose', down = 'fell') => (change >= 0 ? up : down);
// Series names inside a sentence: "Highlight grid electricity", but "Highlight Scope 3".

// ---------------------------------------------------------------------------
// Reasons, from the drivers behind each number
// ---------------------------------------------------------------------------

/** Why grid electricity moved: more solar, generators during load-shedding, or lower use. */
const gridReason = (rows, prior) => {
  const solar = sum(rows, 'solarKwh') - sum(prior, 'solarKwh');
  const generators = sum(rows, 'generatorKwh') - sum(prior, 'generatorKwh');
  const change = sum(rows, 'gridKwh') - sum(prior, 'gridKwh');
  const demand = change + solar + generators;
  const effects = [
    { v: -solar, same: solar > 0 ? `solar at Cape Town supplied ${mwh(solar)} more` : `solar at Cape Town supplied ${mwh(-solar)} less`, offset: `Solar at Cape Town offset ${mwh(Math.abs(solar))} of it.` },
    {
      v: -generators,
      same: generators > 0 ? `generators covered ${mwh(generators)} more during load-shedding` : `load-shedding eased, so generators covered ${mwh(-generators)} less`,
      offset: `Generators during load-shedding offset ${mwh(Math.abs(generators))} of it.`,
    },
    { v: demand, same: demand < 0 ? `the sites used ${mwh(-demand)} less electricity` : `the sites used ${mwh(demand)} more electricity`, offset: `Lower use offset ${mwh(Math.abs(demand))} of it.` },
  ];
  const big = (e) => Math.abs(e.v) >= Math.max(0.25 * Math.abs(change), 2000);
  const drivers = effects.filter((e) => Math.sign(e.v) === Math.sign(change) && big(e)).sort((a, b) => Math.abs(b.v) - Math.abs(a.v));
  const offsets = effects.filter((e) => Math.sign(e.v) !== Math.sign(change) && big(e));
  if (!drivers.length) return '';
  const main = `${capitalise(drivers.slice(0, 2).map((e) => e.same).join(', and '))}.`;
  return offsets.length && drivers.length < 2 ? `${main} ${offsets[0].offset}` : main;
};

const scopeReason = (name, rows, prior) => {
  if (name === 'Scope 1') {
    const generators = sum(rows, generatorEmissions) - sum(prior, generatorEmissions);
    const fleet = sum(rows, fleetEmissions) - sum(prior, fleetEmissions);
    if (generators > 0 && fleet < 0 && generators > 1) return `Fleet diesel fell ${tonnes(-fleet)}, but generators added ${tonnes(generators)} during load-shedding.`;
    if (Math.abs(generators) >= Math.abs(fleet)) {
      return generators > 0 ? `Generators added ${tonnes(generators)} during load-shedding.` : `Generator diesel fell by ${tonnes(-generators)} as load-shedding eased.`;
    }
    return fleet < 0 ? `Most of it is fleet diesel, down ${tonnes(-fleet)}.` : `Fleet diesel rose ${tonnes(fleet)}.`;
  }
  if (name === 'Scope 2') return gridReason(rows, prior);
  const pilot = sum(rows, 'scope3Avoided') - sum(prior, 'scope3Avoided');
  const change = sum(rows, SCOPES[2].fn) - sum(prior, SCOPES[2].fn);
  if (pilot > 1 && pilot >= 0.3 * Math.abs(change)) {
    return `The supplier pilot from September removed ${tonnes(pilot)}${change < 0 && pilot < -change ? ' of it' : ''}.`;
  }
  return `It is ${share(sum(rows, SCOPES[2].fn), sum(rows, totalEmissions))}% of the total, mostly purchased goods and freight.`;
};

/** On-track insight for a 2030 outlook, with what the initiatives would change. */
const targetInsight = ({ id, outlook, all, noun, format, unit, allCount, plan }) => {
  const included = outlook.initiatives;
  const withText = included ? `, with ${NUMBER_WORDS[included]} initiative${included === 1 ? '' : 's'} included` : '';
  let text = `${noun} forecast for ${TARGET_YEAR} is ${format(outlook.projected)} ${unit} against a target of ${format(outlook.target)}${withText}.`;
  if (!outlook.onTrack) {
    text = `${noun} forecast for ${TARGET_YEAR} is ${format(outlook.projected)} ${unit}, above the target of ${format(outlook.target)}.`;
    if (plan && plan.meets) {
      const named = plan.ids.map((pid) => INITIATIVE_BRIEF[pid]);
      text += ` The cheapest way to reach it: ${list(named)}, for ${fmt.rand(plan.upfront)} up front.`;
    } else if (included < allCount) text += ` Every initiative together would bring it to ${format(all.projected)}.`;
    else if (included) text += ` It stays above target even with every initiative.`;
  }
  return {
    id,
    figure: outlook.onTrack ? 'On track' : 'Off track',
    tone: outlook.onTrack ? 'good' : 'bad',
    text,
    action: { type: 'trendMode', value: 'yearly' },
    actionLabel: 'See the forecast by year',
    undoLabel: 'Back to monthly',
  };
};

// ---------------------------------------------------------------------------
// Sustainability tabs. `s` holds the dashboard state: year, month, location,
// initiatives and scenario, plus the climate view's period.
// ---------------------------------------------------------------------------

const moverInsight = (s, defs, unitFormat, reasonOf) => {
  const rows = select(s.year, s.location, s.month);
  const prior = select(s.year - 1, s.location, s.month);
  const moves = defs.map((d) => {
    const now = sum(rows, d.fn);
    const before = sum(prior, d.fn);
    return { ...d, now, before, change: now - before };
  });
  const top = argmax(moves, (m) => Math.abs(m.change));
  const figure = top.before ? fmt.signedPct(pctChange(top.now, top.before)) : fmt.signed(top.change, unitFormat);
  const good = top.better === 'higher' ? top.change > 0 : top.change < 0;
  return {
    id: 'mover',
    figure,
    tone: Math.abs(top.change) < 1 ? null : good ? 'good' : 'bad',
    text: `${top.noun || top.name} ${verb(top.change)} ${unitFormat(Math.abs(top.change))} on ${when(s.year - 1, s.month)}. ${reasonOf(top.name, rows, prior)}`.trim(),
    action: { type: 'highlight', value: top.name },
    actionLabel: `Highlight ${inSentence(top.name)}`,
    undoLabel: 'Clear the highlight',
  };
};

const ghgInsights = (s) => {
  // Where emissions come from, and how efficiently each site earns its revenue.
  const rows = select(s.year, 'all', s.month);
  const total = sum(rows, totalEmissions);
  const sites = LOCATIONS.map((l) => {
    const r = rows.filter((x) => x.location === l.id);
    const e = sum(r, totalEmissions);
    return { ...l, e, intensity: e / (sum(r, 'revenue') / 1e6), solar: sum(r, 'solarKwh') * EF.grid };
  });
  const largest = argmax(sites, (x) => x.e);
  const focus = s.location === 'all' ? largest : sites.find((x) => x.id === s.location);
  const rank = [...sites].sort((a, b) => a.intensity - b.intensity).indexOf(focus);
  const intensity = `${focus.intensity.toFixed(1)} tCO₂e`;
  let detail = `Per R1m of revenue it emits ${intensity}, between the other two.`;
  if (rank === 0) detail = `Per R1m of revenue it emits the least of the three: ${intensity}.`;
  else if (rank === 2) detail = `Per R1m of revenue it emits the most of the three: ${intensity}.`;
  else if (focus.solar > 1) detail = `Rooftop solar there avoided ${tonnes(focus.solar)}.`;

  const all = emissionsOutlook(s.year, s.location, ALL_INITIATIVES);
  return [
    moverInsight(s, SCOPES, tonnes, scopeReason),
    {
      id: 'sites',
      figure: `${share(focus.e, total)}%`,
      text: `${focus === largest ? `${focus.name} produces the largest share of emissions.` : `${possessive(focus.name)} share of emissions in ${when(s.year, s.month)}.`} ${detail}`,
      action: { type: 'location', value: focus.id },
      actionLabel: `Filter to ${focus.name}`,
      undoLabel: 'Show all locations',
    },
    targetInsight({
      id: 'target',
      outlook: emissionsOutlook(s.year, s.location, s.initiatives),
      all,
      noun: 'The emissions',
      format: (v) => fmt.tonnes(v),
      unit: 'tCO₂e',
      allCount: all.initiatives,
      plan: lowestCostPlan(s.year, s.location, s.scenario, s.planGoal),
    }),
  ];
};

const energyReason = (name, rows, prior, s) => {
  if (name === 'Grid electricity') return gridReason(rows, prior);
  const change = sum(rows, name === 'Solar PV' ? 'solarKwh' : 'generatorKwh') - sum(prior, name === 'Solar PV' ? 'solarKwh' : 'generatorKwh');
  if (name === 'Solar PV') {
    if (!sum(prior, 'solarKwh')) return 'Rooftop solar at Cape Town started generating in May 2024.';
    return change > 0 ? 'The panels at Cape Town ran for the whole period.' : 'Less sun than a year earlier.';
  }
  if (change > 0) return `Load-shedding returned${s.year === 2025 && s.month === 'all' ? ' from June to August' : ''}, so generators ran.`;
  return `Load-shedding eased${s.year === 2024 && s.month === 'all' ? ' after March' : ''}, so generators ran less.`;
};

const energyInsights = (s) => {
  const c = STORY.recycling;
  const recycling = (s.year > c.year || (s.year === c.year && (s.month === 'all' || s.month >= c.month))) && (s.location === 'all' || s.location === c.location);
  let water;
  if (recycling) {
    const r = select(s.year, c.location, s.month);
    const change = pctChange(sum(r, 'waterKl'), sum(select(s.year - 1, c.location, s.month), 'waterKl'));
    water = {
      id: 'water',
      figure: `${fmt.kl(sum(r, 'waterSavedKl'), true)} kL`,
      tone: 'good',
      text: `Water saved at ${placeName(c.location)} by greywater recycling, which started in March ${c.year}. Use there is ${Math.abs(Math.round(change))}% ${change < 0 ? 'lower' : 'higher'} than in ${when(s.year - 1, s.month)}.`,
      action: { type: 'location', value: c.location },
      actionLabel: `Filter to ${placeName(c.location)}`,
      undoLabel: 'Show all locations',
    };
  } else {
    const rows = select(s.year, 'all', s.month);
    const total = sum(rows, 'waterKl');
    const sites = LOCATIONS.map((l) => ({ ...l, v: sum(rows.filter((r) => r.location === l.id), 'waterKl') }));
    const largest = argmax(sites, (x) => x.v);
    const focus = s.location === 'all' ? largest : sites.find((x) => x.id === s.location);
    water = {
      id: 'water',
      figure: `${share(focus.v, total)}%`,
      text:
        focus === largest
          ? `${focus.name} uses the most water of the three sites: ${fmt.kl(focus.v)} kL in ${when(s.year, s.month)}.`
          : `${possessive(focus.name)} share of water use: ${fmt.kl(focus.v)} kL in ${when(s.year, s.month)}.`,
      action: { type: 'location', value: focus.id },
      actionLabel: `Filter to ${focus.name}`,
      undoLabel: 'Show all locations',
    };
  }
  const all = gridOutlook(s.year, s.location, ALL_INITIATIVES);
  return [
    moverInsight(s, SOURCES, mwh, (name, rows, prior) => energyReason(name, rows, prior, s)),
    water,
    targetInsight({
      id: 'target',
      outlook: gridOutlook(s.year, s.location, s.initiatives),
      all,
      noun: 'The grid electricity',
      format: (v) => fmt.mwh(v),
      unit: 'MWh',
      allCount: all.initiatives,
    }),
  ];
};

const safetyInsights = (s) => {
  // Where incidents happen over the year: the highest rate, or the selected location.
  const rows = select(s.year, 'all');
  const sites = LOCATIONS.map((l) => {
    const r = rows.filter((x) => x.location === l.id);
    return { ...l, count: sum(r, recordables), rate: perMillionHours(r, recordables) };
  });
  const highest = argmax(sites, (x) => x.rate);
  const focus = s.location === 'all' ? highest : sites.find((x) => x.id === s.location);
  const c = STORY.cluster;
  const clusterCount =
    s.year === c.year && focus.id === c.location
      ? sum(select(s.year, focus.id).filter((r) => r.month >= c.month && r.month <= c.end), recordables)
      : 0;
  const rate = `${focus.rate.toFixed(1)} per million hours worked`;
  let where;
  if (clusterCount >= 3) {
    where = {
      figure: `${clusterCount} of ${focus.count}`,
      text: `Of ${possessive(focus.name)} ${focus.count} recordable incidents, ${clusterCount} came between April and June, in a cluster of forklift and racking incidents.`,
    };
  } else if (!focus.count) {
    where = { figure: '0', tone: 'good', text: `No recordable incidents at ${focus.name} in ${s.year}.` };
  } else {
    where = {
      figure: String(focus.count),
      text:
        focus === highest
          ? `Recordable incidents at ${focus.name} in ${s.year}, the highest rate of the three sites at ${rate}.`
          : `Recordable incidents at ${focus.name} in ${s.year}, a rate of ${rate}.`,
    };
  }

  // How each incident type moved from the first half to the second (retraining started in July 2025).
  const yearRows = select(s.year, s.location);
  const split = STORY.retraining.month;
  const types = INCIDENT_TYPES.map((t) => ({
    ...t,
    before: sum(yearRows.filter((r) => r.month < split), t.fn),
    after: sum(yearRows.filter((r) => r.month >= split), t.fn),
  }));
  const top = argmax(types, (t) => Math.abs(t.after - t.before));
  const retrained = s.year === STORY.retraining.year;
  const typeText = retrained
    ? `${top.name} ${verb(top.after - top.before)} from ${top.before} before forklift retraining started in July to ${top.after} after it.`
    : `${top.name}: ${top.before} in the first half of ${s.year} and ${top.after} in the second.`;

  // The year's rate against target, and its worst month.
  const trifr = perMillionHours(yearRows, recordables);
  const byMonth = monthly(yearRows, recordables);
  const worst = byMonth.indexOf(Math.max(...byMonth));
  const onTarget = trifr <= TARGETS.trifr;

  return [
    { id: 'where', ...where, action: { type: 'location', value: focus.id }, actionLabel: `Filter to ${focus.name}`, undoLabel: 'Show all locations' },
    {
      id: 'types',
      figure: `${top.before} → ${top.after}`,
      tone: top.after < top.before ? 'good' : top.after > top.before ? 'bad' : null,
      text: typeText,
      action: { type: 'highlight', value: top.name },
      actionLabel: `Highlight ${inSentence(top.name)}`,
      undoLabel: 'Clear the highlight',
    },
    {
      id: 'trifr',
      figure: fmt.rate(trifr),
      tone: onTarget ? 'good' : 'bad',
      text: `TRIFR for ${s.year}, ${onTarget ? 'under' : 'above'} the target of ${TARGETS.trifr}. ${MONTH_NAMES[worst]} was the worst month, with ${byMonth[worst]} recordable incident${byMonth[worst] === 1 ? '' : 's'}.`,
      action: { type: 'month', value: worst },
      actionLabel: `Show ${MONTH_NAMES[worst]}`,
      undoLabel: 'Show the full year',
    },
  ];
};

// What a planned initiative does to a cost. `there` names the initiative
// without its location, when the sentence has just named it.
const leverText = (s, risk, part, there = false) => {
  const levers = INITIATIVES.filter((i) => part.initiatives.includes(i.id) && appliesAt(i, s.location));
  if (!levers.length) return ' No planned initiative reduces it.';
  const phrase = (id) => (there ? INITIATIVE_SHORT : INITIATIVE_PHRASES)[id];
  const on = levers.filter((i) => s.initiatives.includes(i.id));
  const pct = Math.round(Math.abs(risk.lower) * 100);
  if (on.length === 1) return ` ${capitalise(phrase(on[0].id))} ${risk.lower >= 0 ? 'lowers' : 'raises'} it by ${pct}%.`;
  if (on.length > 1) return ` The ${NUMBER_WORDS[on.length]} selected initiatives that change it ${risk.lower >= 0 ? 'lower' : 'raise'} it by ${pct}% together.`;
  // None selected: the one that would lower it most
  const options = levers.map((lever) => {
    const withLever = climateOutlook(s.year, s.location, [...s.initiatives, lever.id], s.scenario).risks.find((r) => r.id === risk.id);
    return { lever, lower: 1 - withLever.planned / risk.planned };
  });
  const best = argmax(options, (o) => o.lower);
  return best.lower > 0.005 ? ` Adding ${phrase(best.lever.id)} would lower it by ${Math.round(best.lower * 100)}%.` : ' No planned initiative reduces it.';
};

const financeInsights = (s) => {
  const co = climateOutlook(s.year, s.location, s.initiatives, s.scenario);
  const carbon = co.risks.find((r) => r.id === 'carbon');
  const largest = argmax(co.risks, (r) => r.planned);
  const largestPart = COST_PARTS.find((c) => c.risk === largest.id);

  const physical = co.risks.filter((r) => r.hazard);
  let hazard;
  if (physical.length) {
    const top = argmax(physical, (r) => r.planned);
    const part = COST_PARTS.find((c) => c.risk === top.id);
    hazard = {
      id: 'physical',
      figure: fmt.rand(top.planned),
      text: `${top.name} at ${placeName(HAZARDS[top.hazard].location)}: the largest physical cost a year by ${TARGET_YEAR}.${leverText(s, top, part, true)}`,
      action: { type: 'financeView', value: 'climate', hazard: top.hazard },
    };
  } else {
    const site = CLIMATE_SITES[s.location];
    const worst = argmax(HAZARD_TYPES, (h) => siteRating(s.location, h.id, TARGET_YEAR));
    hazard = {
      id: 'physical',
      figure: `${site.hotDays[1]} days`,
      tone: 'bad',
      text: `Above 30°C a year at ${placeName(s.location)} by ${TARGET_YEAR}, up from ${site.hotDays[0]} now. ${worst.name} is its highest-rated hazard.`,
      action: { type: 'financeView', value: 'climate', hazard: 'heat' },
    };
  }

  return [
    {
      id: 'carbon',
      figure: fmt.rand(carbon.planned),
      text: `Estimated carbon tax in ${TARGET_YEAR} at a scenario price of R${fmt.count(s.scenario.carbonPrice)} per tCO₂e, against ${fmt.rand(carbon.now)} in ${s.year}.`,
      action: { type: 'highlight', value: 'Carbon tax' },
      actionLabel: 'Highlight carbon tax',
      undoLabel: 'Clear the highlight',
    },
    {
      id: 'largest',
      figure: `${share(largest.planned, co.total2030)}%`,
      text: `${largestPart.name} is the largest climate-related cost by ${TARGET_YEAR}, at ${fmt.rand(largest.planned)} a year.${leverText(s, largest, largestPart)}`,
      action: { type: 'highlight', value: largestPart.name },
      actionLabel: `Highlight ${inSentence(largestPart.name)}`,
      undoLabel: 'Clear the highlight',
    },
    { ...hazard, actionLabel: 'Open Climate Risk', undoLabel: 'Open Climate Risk' },
  ];
};

const climateInsights = (s) => {
  const periodText = s.period === 'now' ? 'now' : `by ${TARGET_YEAR}`;
  const counts = HAZARD_TYPES.map((h) => {
    const high = LOCATIONS.filter((l) => siteRating(l.id, h.id, s.period) >= 3);
    return { ...h, high, score: high.length * 10 + sum(LOCATIONS, (l) => siteRating(l.id, h.id, s.period)) };
  });
  const top = argmax(counts, (h) => h.score);

  const sites = LOCATIONS.map((l) => ({ ...l, now: CLIMATE_SITES[l.id].hotDays[0], later: CLIMATE_SITES[l.id].hotDays[1] }));
  const hottest = argmax(sites, (x) => x.later - x.now);
  const focus = s.location === 'all' ? hottest : sites.find((x) => x.id === s.location);
  const others = Math.max(...sites.filter((x) => x.id !== focus.id).map((x) => x.later));

  const exposure = carbonExposure(s.year, s.initiatives).filter((l) => s.location === 'all' || l.id === s.location);
  const now = sum(exposure, 'now');
  const planned = sum(exposure, 'planned');

  return [
    {
      id: 'hazard',
      figure: `${top.high.length} of ${LOCATIONS.length}`,
      text: `Sites rated high or very high for ${top.name.toLowerCase()} ${periodText}: ${list(top.high.map((l) => l.name))}.`,
      action: { type: 'hazard', value: top.id },
      actionLabel: `Highlight ${top.name.toLowerCase()}`,
      undoLabel: 'Clear the highlight',
    },
    {
      id: 'heat',
      figure: `${focus.later} days`,
      tone: focus.later > focus.now ? 'bad' : null,
      text: `Above 30°C a year at ${focus.name} by ${TARGET_YEAR}, up from ${focus.now} now.${focus === hottest ? ` The other sites stay at ${others} or fewer.` : ''}`,
      action: { type: 'location', value: focus.id },
      actionLabel: `Filter to ${focus.name}`,
      undoLabel: 'Show all locations',
    },
    {
      id: 'exposure',
      ...(now - planned >= 1
        ? {
            figure: fmt.signedPct(pctChange(planned, now), 0),
            tone: 'good',
            text: `Scope 1 and 2 emissions exposed to carbon pricing by ${TARGET_YEAR} with the selected initiatives: ${fmt.tonnes(planned)} tCO₂e, from ${fmt.tonnes(now)} in ${s.year}.`,
          }
        : {
            figure: `${fmt.tonnes(now)} t`,
            text: `Scope 1 and 2 emissions exposed to carbon pricing in ${s.year}. None of the selected initiatives reduce them.`,
          }),
      action: { type: 'financeView', value: 'financial', highlight: 'Carbon tax' },
      actionLabel: 'See the carbon tax cost',
      undoLabel: 'See the carbon tax cost',
    },
  ];
};

export const sustainabilityInsights = (tab, s) => {
  if (tab === 'ghg') return ghgInsights(s);
  if (tab === 'energy') return energyInsights(s);
  if (tab === 'safety') return safetyInsights(s);
  return s.financeView === 'climate' ? climateInsights(s) : financeInsights(s);
};

// ---------------------------------------------------------------------------
// Business tabs. `s` holds year, month, clientId and expenseId.
// ---------------------------------------------------------------------------

const marginOf = (rows) => {
  const revenue = sum(rows, 'revenue');
  return revenue ? (sum(rows, 'ebitda') / revenue) * 100 : 0;
};
const isFrom = (event, year, month) => year > event.year || (year === event.year && (month === 'all' || month >= event.month));

const overviewInsights = (s) => {
  const rows = selectBusiness(s.year, s.month);
  const priorRows = selectBusiness(s.year - 1, s.month);
  const revenue = sum(rows, 'revenue');

  // Client concentration.
  const clients = clientTotals(rows).sort((a, b) => b.value - a.value);
  const focus = s.clientId ? clients.find((c) => c.id === s.clientId) : clients[0];
  const priorValue = clientTotals(priorRows).find((c) => c.id === focus.id).value;
  const priorShare = share(priorValue, sum(priorRows, 'revenue'));
  const focusShare = share(focus.value, revenue);
  const marula = focus.id === 'marula' && isFrom(BUSINESS_STORY.marula, s.year, s.month) ? ' Its larger contract started in July 2024.' : '';
  const clientText =
    focus === clients[0]
      ? `${focus.name} is the largest client. The top two bring in ${share(clients[0].value + clients[1].value, revenue)}% of revenue.`
      : `${possessive(focus.name)} share of revenue, ${focusShare > priorShare ? 'up from' : focusShare < priorShare ? 'down from' : 'the same as'} ${priorShare}% in ${when(s.year - 1, s.month)}.${marula}`;

  // Margin for the year, and the events behind it.
  const yearRows = selectBusiness(s.year);
  const margin = marginOf(yearRows);
  const priorMargin = marginOf(selectBusiness(s.year - 1));
  const { hires, marula: contract, fees } = BUSINESS_STORY;
  let reason = '';
  let eventMonth = null;
  if (s.year === hires.year) {
    const fee = fees.find((f) => f.year === s.year);
    const after = marginOf(yearRows.filter((r) => r.month >= hires.month));
    const before = marginOf(selectBusiness(s.year - 1).filter((r) => r.month >= hires.month));
    reason = ` The ${Math.round(fee.rise * 100)}% fee rise in March lifted it. Two hires from September cut the last four months to ${Math.round(after)}%, from ${Math.round(before)}%.`;
    eventMonth = hires.month;
  } else if (s.year === contract.year) {
    const first = marginOf(yearRows.filter((r) => r.month < contract.month));
    const second = marginOf(yearRows.filter((r) => r.month >= contract.month));
    reason = ` The larger Marula Bend Freight contract lifted it from ${Math.round(first)}% before July to ${Math.round(second)}% after.`;
    eventMonth = contract.month;
  }

  // The cost that grew most, or the selected expense.
  const costs = EXPENSES.map((e) => ({
    ...e,
    now: sum(rows, (r) => r.expenses[e.id]),
    before: sum(priorRows, (r) => r.expenses[e.id]),
  }));
  const cost = s.expenseId ? costs.find((e) => e.id === s.expenseId) : argmax(costs, (e) => e.now - e.before);
  const costChange = pctChange(cost.now, cost.before);
  let costReason = '';
  if (cost.id === 'salaries' && s.year === hires.year && isFrom(hires, s.year, s.month)) costReason = ' Two consultants joined in September.';
  else if (cost.id === 'salaries' && s.year === contract.year && isFrom(contract, s.year, s.month)) costReason = ' One more person joined for the Marula contract in July.';

  return [
    {
      id: 'clients',
      figure: `${focusShare}%`,
      text: clientText,
      action: { type: 'client', value: focus.id },
      actionLabel: `Filter to ${focus.name}`,
      undoLabel: 'Show all clients',
    },
    {
      id: 'margin',
      figure: `${margin.toFixed(1)}%`,
      tone: margin >= priorMargin ? 'good' : 'bad',
      text: `EBITDA margin for ${s.year}, ${margin >= priorMargin ? 'up' : 'down'} from ${priorMargin.toFixed(1)}% in ${s.year - 1}.${reason}`,
      action: eventMonth === null ? { type: 'month', value: 0 } : { type: 'month', value: eventMonth },
      actionLabel: `Show ${MONTH_NAMES[eventMonth ?? 0]}`,
      undoLabel: 'Show the full year',
    },
    {
      id: 'costs',
      figure: fmt.signedPct(costChange, 0),
      text: `${cost.name} ${verb(costChange)} ${Math.abs(Math.round(costChange))}% on ${when(s.year - 1, s.month)} to ${fmt.rand(cost.now)}, ${share(cost.now, sum(rows, 'opex'))}% of operating expenses.${costReason}`,
      action: { type: 'expense', value: cost.id },
      actionLabel: `Filter to ${cost.name.toLowerCase()}`,
      undoLabel: 'Show all expenses',
    },
  ];
};

const cashInsights = (s) => {
  const lastMonth = s.month === 'all' ? 11 : s.month;
  const end = periodEnd(s.year, s.month);
  const endLabel = `${MONTH_NAMES[lastMonth]} ${s.year}`;

  // Who owes the oldest money.
  const late = end.debtors60;
  const focus = s.clientId ? CLIENTS.find((c) => c.id === s.clientId) : argmax(CLIENTS, (c) => end.clientDebtors[c.id].late);
  const slower = focus.id === 'quillstone' && isFrom(BUSINESS_STORY.quillstone, s.year, lastMonth);

  // Debtor days by month: the peak and the low.
  const yearRows = selectBusiness(s.year);
  const days = yearRows.map((r) => debtorDays([r]));
  const peak = days.indexOf(Math.max(...days));
  const low = days.indexOf(Math.min(...days));

  // The largest month of payments, and why.
  const out = yearRows.reduce((a, b) => (b.cashOut > a.cashOut ? b : a));
  const why = out.dividend ? `, including the ${fmt.rand(out.dividend)} annual dividend` : out.tax ? `, including ${fmt.rand(out.tax)} of provisional tax` : '';

  return [
    {
      id: 'late',
      figure: fmt.rand(late),
      tone: 'bad',
      text: `Owed for more than 60 days at the end of ${endLabel}. ${focus.name} ${focus.parties ? 'owe' : 'owes'} ${share(end.clientDebtors[focus.id].late, late)}% of it${slower ? ' and has paid more slowly since June' : ''}.`,
      action: { type: 'client', value: focus.id },
      actionLabel: `Filter to ${focus.name}`,
      undoLabel: 'Show all clients',
    },
    {
      id: 'days',
      figure: `${Math.round(days[peak])} days`,
      tone: days[peak] > BUSINESS_TARGETS.debtorDays ? 'bad' : 'good',
      text: `Debtor days peaked in ${MONTH_NAMES[peak]}, against a target of ${BUSINESS_TARGETS.debtorDays}. They were lowest in ${MONTH_NAMES[low]}, at ${Math.round(days[low])}.`,
      action: { type: 'month', value: peak },
      actionLabel: `Show ${MONTH_NAMES[peak]}`,
      undoLabel: 'Show the full year',
    },
    {
      id: 'outflow',
      figure: fmt.rand(out.cashOut),
      text: `Paid out in ${MONTH_NAMES[out.month]}, the largest month of the year${why}. The bank balance ended the month at ${fmt.rand(out.cashBalance)}.`,
      action: { type: 'month', value: out.month },
      actionLabel: `Show ${MONTH_NAMES[out.month]}`,
      undoLabel: 'Show the full year',
    },
  ];
};

// Decisions & Forecast: the best option, the cash it gives up on the way, and
// another decision worth a look. `s` holds decisionId, decisionValues and focus.
const decisionInsights = (s) => {
  const o = decisionOutcome(s.decisionId, s.decisionValues[s.decisionId]);
  const signed = (v) => fmt.signed(v, (x) => fmt.rand(x));

  const best =
    o.best.id === 'none'
      ? {
          id: 'best',
          figure: o.none.name,
          text: 'Neither option adds profit over 2026 and 2027 while keeping cash above one month’s costs.',
          action: { type: 'option', value: 'none' },
          actionLabel: `Focus on “${o.none.name}”`,
        }
      : {
          id: 'best',
          figure: signed(o.best.profitChange),
          tone: 'good',
          text: `More profit over 2026 and 2027 ${ifYou(o.best.name)} than ${ifYou(o.none.name)}: the best of the three.`,
          action: { type: 'option', value: o.best.id },
          actionLabel: 'Focus on it',
        };

  // The option that falls furthest behind on cash for a while, and when it catches up
  const held = argmax(o.options, (x) => x.tied.value);
  const richer = argmax(o.options, (x) => x.cashChange);
  const cash =
    held.tied.value >= 1000
      ? {
          id: 'cash',
          figure: fmt.rand(held.tied.value),
          tone: held.below !== null ? 'bad' : null,
          text: `Cash is up to this much lower in ${o.when(held.tied.t)} ${ifYou(held.name)} than ${ifYou(o.none.name)}. ${
            held.ahead === null ? 'It stays behind to the end of 2027.' : `It pulls ahead from ${o.when(held.ahead)}.`
          }${held.below !== null ? ` It falls below one month’s costs in ${o.when(held.below)}.` : ''}`,
          action: { type: 'option', value: held.id },
          actionLabel: 'Focus on it',
        }
      : {
          id: 'cash',
          figure: signed(richer.cashChange),
          tone: 'good',
          text: `More cash by December 2027 ${ifYou(richer.name)}, and never less on the way.`,
          action: { type: 'option', value: richer.id },
          actionLabel: 'Focus on it',
        };

  // Another decision, with what its best option adds at the numbers set there
  const others = DECISIONS.filter((d) => d.id !== s.decisionId).map((d) => ({ d, out: decisionOutcome(d.id, s.decisionValues[d.id]) }));
  const next = argmax(others, (x) => x.out.best.profitChange);
  const other = {
    id: 'other',
    figure: next.out.best.id === 'none' ? next.out.none.name : signed(next.out.best.profitChange),
    tone: next.out.best.id === 'none' ? null : 'good',
    text:
      next.out.best.id === 'none'
        ? `${next.d.label}: “${next.out.none.name}” comes out best with the numbers set there.`
        : `${next.d.label}: this much more profit over two years ${ifYou(next.out.best.name)}.`,
    action: { type: 'decision', value: next.d.id },
    actionLabel: `Open ${next.d.label.toLowerCase()}`,
  };

  return [best, cash, other].map((i) => ({ ...i, undoLabel: i.action.type === 'decision' ? i.actionLabel : 'Clear the focus' }));
};

export const businessInsights = (tab, s) => {
  if (tab === 'decisions') return decisionInsights(s);
  return tab === 'cash' ? cashInsights(s) : overviewInsights(s);
};

// ---------------------------------------------------------------------------
// Whether an insight's interaction is the one currently applied
// ---------------------------------------------------------------------------

export const isApplied = (action, s) => {
  switch (action.type) {
    case 'location':
      return s.location === action.value;
    case 'highlight':
      return s.highlight === action.value;
    case 'month':
      return s.month === action.value;
    case 'trendMode':
      return s.trendMode === action.value;
    case 'hazard':
      return s.hazard === action.value;
    case 'client':
      return s.clientId === action.value;
    case 'expense':
      return s.expenseId === action.value;
    case 'option':
      return s.focus === action.value;
    case 'decision':
      return s.decisionId === action.value;
    default:
      return false;
  }
};
