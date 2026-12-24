/**
 * Demo dataset + model for the interactive dashboard on /data-kpis/.
 *
 * `records` holds one row per location per month (2023 base year to 2025),
 * the shape a centralised data model has once fuel cards, utility bills,
 * procurement, HR and the ledger are joined. Every figure in the dashboard is
 * computed from these rows, so the tabs always agree: Scope 2 comes from the
 * same kWh as the energy tab, carbon tax from the same Scope 1 tonnes.
 *
 * The rows follow a story (see STORY and EVENTS): rooftop solar at Cape Town
 * from May 2024, load-shedding early in 2024 and again in the 2025 winter
 * (generators burn more diesel, with pump prices moving month by month),
 * greywater recycling at Gqeberha from March 2025, a supplier pilot that
 * lowers Scope 3 from September 2025, and a cluster of safety incidents at
 * Johannesburg in the second quarter of 2025 followed by retraining. The
 * charts mark these events and the insights explain movements with them.
 *
 * To run the dashboard on real data, replace `records` with rows in the same
 * shape. The business is fictional.
 */

import { HAZARD_TYPES, hazardAt, rate } from './climateHazards';

export { HAZARD_TYPES };

export const LOCATIONS = [
  { id: 'wc', name: 'Western Cape', site: 'Cape Town' },
  { id: 'ec', name: 'Eastern Cape', site: 'Gqeberha' },
  { id: 'gp', name: 'Gauteng', site: 'Johannesburg' },
];
export const locationById = (id) => LOCATIONS.find((l) => l.id === id) || null;

export const BASE_YEAR = 2023;
export const YEARS = [2024, 2025];
export const TARGET_YEAR = 2030;
export const MONTH_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

// Chart colours: traditional Japanese colours, the same values as the site's
// Tailwind tokens. Marks use these; text always uses the ink tokens.
export const PALETTE = {
  pine: '#1B3F2B', // forest-deep
  midori: '#2A603B', // forest
  rokusho: '#407A52', // forest-light
  celadon: '#819C8B', // sage
  byakuroku: '#A5BA93',
  paleGreen: '#D5DECD',
  sand: '#E2BE9F', // sandstone, eggshell
  sandLight: '#F4EBDF',
  paper: '#FBF7EF', // cream
  grid: '#E9E1D4',
  ink: '#27221F', // charcoal
  grey: '#656255', // charcoal-light
  kaba: '#B64925', // accent
  bengara: '#913225', // accent-hover
  araigaki: '#EC8254', // accent-soft
  palePersimmon: '#F5E3D3',
  deepBengara: '#5C2316',
  indigo: '#264348',
  asagi: '#48929B',
  ochre: '#BE7F51',
};

// Series slots, fixed order: first series, second, third, prior year.
export const COLORS = {
  first: PALETTE.pine,
  second: PALETTE.celadon,
  third: PALETTE.kaba,
  prior: PALETTE.sand,
};

// Hazard ratings, one hue light to dark: low to very high.
export const RATING_COLORS = [PALETTE.palePersimmon, PALETTE.araigaki, PALETTE.kaba, PALETTE.bengara];

// Time horizons for climate-related risks, one hue dark to light: nearest first.
export const HORIZONS = {
  short: { name: 'Short term', span: 'to 2027', color: PALETTE.pine, dark: true },
  medium: { name: 'Medium term', span: '2028 to 2030', color: PALETTE.celadon },
  long: { name: 'Long term', span: 'beyond 2030', color: PALETTE.paleGreen },
};

// Seeded PRNG so every visitor (and the prerender) sees identical numbers.
export const mulberry32 = (seed) => () => {
  let t = (seed += 0x6d2b79f5);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const rand = mulberry32(20251231);
const jitter = (pct) => 1 + (rand() * 2 - 1) * pct;
// Incidents draw from their own stream, so the safety story stays put when other figures change.
const incidentRand = mulberry32(981);
const poisson = (mean) => {
  const limit = Math.exp(-mean);
  let k = 0;
  let p = 1;
  do {
    k += 1;
    p *= incidentRand();
  } while (p > limit);
  return k - 1;
};

// ---------------------------------------------------------------------------
// The story behind the numbers
// ---------------------------------------------------------------------------

/** Month index across years, for comparing dates. */
export const monthIndex = (year, month) => year * 12 + month;
const isFrom = (event, year, month) => monthIndex(year, month) >= monthIndex(event.year, event.month);
const inSpan = (event, year, month) => event.year === year && month >= event.month && month <= event.end;

export const STORY = {
  solar: { year: 2024, month: 4, location: 'wc' }, // rooftop solar at Cape Town from May 2024
  recycling: { year: 2025, month: 2, location: 'ec', cut: 0.34 }, // greywater recycling at Gqeberha from March 2025
  suppliers: { year: 2025, month: 8, cut: 0.14 }, // supplier pilot from September 2025, full effect by November
  cluster: { year: 2025, month: 3, end: 5, location: 'gp' }, // incident cluster at Johannesburg, April to June 2025
  retraining: { year: 2025, month: 6, location: 'gp' }, // forklift retraining from July 2025
};

// Share of each month the grid was down (load-shedding), which sets generator use:
// heavy through 2023, easing after March 2024, then a winter return in 2025.
const LOAD_SHEDDING = {
  2023: [0.75, 0.9, 0.85, 0.6, 0.7, 0.95, 1, 0.85, 0.6, 0.65, 0.55, 0.5],
  2024: [0.45, 0.35, 0.3, 0.03, 0.02, 0.03, 0.03, 0.02, 0.02, 0.02, 0.02, 0.02],
  2025: [0.03, 0.12, 0.04, 0.03, 0.05, 0.75, 1, 0.75, 0.05, 0.03, 0.02, 0.02],
};

/**
 * Dated events shown on the trend charts. `charts` says where each appears,
 * `locations` limits it to sites (all sites when absent), and `series` names
 * the series it moved, so a highlighted series keeps its own events in focus.
 */
export const EVENTS = [
  {
    id: 'loadshedding-2024',
    year: 2024,
    month: 0,
    end: 2,
    label: 'Load-shedding',
    detail: 'Grid outages until March 2024. Diesel generators covered the gaps at all three sites.',
    charts: ['ghg', 'energy', 'fuel'],
    series: ['Scope 1', 'Generators', 'Grid electricity'],
  },
  {
    id: 'solar',
    year: 2024,
    month: 4,
    label: 'Solar on',
    detail: 'Rooftop solar started generating at Cape Town in May 2024, cutting grid electricity and Scope 2.',
    charts: ['ghg', 'energy'],
    locations: ['wc'],
    series: ['Scope 2', 'Grid electricity', 'Solar PV'],
  },
  {
    id: 'loadshedding-2025',
    year: 2025,
    month: 5,
    end: 7,
    label: 'Winter load-shedding',
    detail: 'Grid outages from June to August 2025. Generators ran at all three sites, raising diesel use and Scope 1.',
    charts: ['ghg', 'energy', 'fuel'],
    series: ['Scope 1', 'Generators', 'Grid electricity'],
  },
  {
    id: 'recycling',
    year: 2025,
    month: 2,
    label: 'Water recycling',
    detail: 'Greywater recycling started at Gqeberha in March 2025. The site now uses about a third less water.',
    charts: ['water'],
    locations: ['ec'],
  },
  {
    id: 'suppliers',
    year: 2025,
    month: 8,
    label: 'Supplier pilot',
    detail: 'Five key suppliers moved to lower-carbon freight and packaging from September 2025, lowering Scope 3.',
    charts: ['ghg'],
    series: ['Scope 3'],
  },
  {
    id: 'cluster',
    year: 2025,
    month: 3,
    end: 5,
    label: 'Incident cluster',
    detail: 'Forklift and racking incidents at the Johannesburg warehouse from April to June 2025.',
    charts: ['safety'],
    locations: ['gp'],
  },
  {
    id: 'retraining',
    year: 2025,
    month: 6,
    label: 'Retraining',
    detail: 'Forklift retraining and weekly racking checks at all three sites from July 2025, starting at Johannesburg.',
    charts: ['safety'],
  },
];

// An event with an end ran for those months; one without started then and carried on.
const eventWhen = (e) =>
  e.end != null ? `${MONTH_NAMES[e.month]} to ${MONTH_NAMES[e.end]} ${e.year}` : `From ${MONTH_NAMES[e.month]} ${e.year}`;

const generatorNote = (rows) =>
  `Generators supplied ${fmt.mwh(sum(rows, 'generatorKwh'))} MWh in those months, burning ${fmt.count(sum(rows, 'generatorL') / 1000)} kL of diesel: ${fmt.count(sum(rows, generatorEmissions))} tCO₂e of Scope 1.`;

// What each event did to the numbers: `rows` are its months (to December for one that carried
// on) at the sites on screen, `prior` the same months a year earlier, `before` the months of
// the year before it started.
const EVENT_EFFECTS = {
  'loadshedding-2024': ({ rows }) => generatorNote(rows),
  solar: ({ rows }) => `Solar supplied ${fmt.mwh(sum(rows, 'solarKwh'))} MWh by December, so Scope 2 was ${fmt.count(sum(rows, solarAvoided))} tCO₂e lower.`,
  'loadshedding-2025': ({ rows }) => generatorNote(rows),
  recycling: ({ rows }) => `${fmt.kl(sum(rows, 'waterSavedKl'))} kL of water saved by December.`,
  suppliers: ({ rows }) => `Scope 3 was ${fmt.count(sum(rows, 'scope3Avoided'))} tCO₂e lower from September to December.`,
  cluster: ({ rows, prior }) => `${sum(rows, recordables)} recordable incidents in those three months, against ${sum(prior, recordables)} a year earlier.`,
  retraining: ({ rows, before }) => `${sum(rows, recordables)} recordable incidents from July to December, against ${sum(before, recordables)} from January to June.`,
};

const eventImpact = (e, location) => {
  const effect = EVENT_EFFECTS[e.id];
  if (!effect) return null;
  const at = (r) => (location === 'all' ? !e.locations || e.locations.includes(r.location) : r.location === location);
  const last = e.end ?? MONTH_LABELS.length - 1;
  const during = (r) => r.month >= e.month && r.month <= last;
  return effect({
    rows: select(e.year, 'all').filter((r) => at(r) && during(r)),
    prior: select(e.year - 1, 'all').filter((r) => at(r) && during(r)),
    before: select(e.year, 'all').filter((r) => at(r) && r.month < e.month),
  });
};

/**
 * Events for one chart, year and location filter, as chart annotations (index = month):
 * notes on the timeline, with what each did to the numbers (`impact`). They never filter
 * the data.
 */
export const eventsFor = (chart, year, location = 'all') =>
  EVENTS.filter(
    (e) => e.charts.includes(chart) && e.year === year && (location === 'all' || !e.locations || e.locations.includes(location))
  ).map((e) => ({ ...e, index: e.month, end: e.end ?? null, when: eventWhen(e), impact: eventImpact(e, location) }));

// ---------------------------------------------------------------------------
// Monthly records
// ---------------------------------------------------------------------------

export const EF = {
  diesel: 0.00268, // tCO2e per litre
  petrol: 0.00231, // tCO2e per litre
  grid: 0.00095, // tCO2e per kWh, South African grid (approx.)
};
const GENERATOR_KWH_PER_L = 3.4;

// Monthly volumes per site. `generator` is diesel at full load-shedding;
// `demand` is electricity before solar and generators; `fleet` is the diesel of
// the trucks and vans, `petrol` that of the light vehicles.
const PROFILE = {
  wc: { revenue: 10.5e6, fleet: 29000, petrol: 3200, generator: 4500, demand: 64000, water: 1450, staff: 210, solarKwh: 17000 },
  ec: { revenue: 7.2e6, fleet: 22000, petrol: 2400, generator: 3500, demand: 37000, water: 1300, staff: 140, solarKwh: 0 },
  gp: { revenue: 16e6, fleet: 39000, petrol: 4300, generator: 6500, demand: 63000, water: 1850, staff: 300, solarKwh: 0 },
};
// Petrol draws from its own stream, so adding it left every other figure as it was.
const petrolRand = mulberry32(5150);

// Incidents per million hours worked, by type, before the story's effects.
const INCIDENT_RATES = {
  2023: { mtc: 15.5, lti: 3.6, serious: 3.0 },
  2024: { mtc: 12.5, lti: 3.0, serious: 2.5 },
  2025: { mtc: 10.5, lti: 2.6, serious: 2.0 },
};
const incidentFactor = (location, year, month) => {
  if (location === STORY.cluster.location && inSpan(STORY.cluster, year, month)) return 2.6;
  if (isFrom(STORY.retraining, year, month)) return location === STORY.retraining.location ? 0.3 : 0.55;
  return 1;
};

export const PRICES = {
  electricity: { 2023: 2.05, 2024: 2.3, 2025: 2.6 }, // R per kWh
  diesel: { 2023: 23.4, 2024: 22.6, 2025: 21.9 }, // R per litre, the year's average
  petrol: { 2023: 23.8, 2024: 23.1, 2025: 21.8 }, // R per litre, the year's average
  water: { 2023: 38, 2024: 42, 2025: 46 }, // R per kL
  carbonTax: { 2023: 159, 2024: 190, 2025: 236 }, // R per tCO2e, used for the estimate only
};
// Pump prices change every month in South Africa: each month's price is the year's average
// moved by that month's swing (illustrative).
const FUEL_SWING = {
  2023: [0.03, 0.05, 0.02, 0.04, 0.03, -0.02, -0.06, -0.03, 0.04, 0.06, -0.04, -0.08],
  2024: [-0.04, 0.01, 0.04, 0.05, 0.02, -0.02, -0.03, -0.01, -0.04, -0.03, 0.01, 0.02],
  2025: [0.01, 0.02, 0.03, -0.02, -0.03, 0.01, 0.02, 0.01, -0.01, -0.02, -0.01, -0.01],
};
export const fuelPrice = (fuel, year, month) => PRICES[fuel][year] * (1 + FUEL_SWING[year][month]);
// Share of Scope 1 emissions that is taxable after allowances (simplified).
const TAXABLE_SHARE = 0.4;

export const records = [BASE_YEAR, ...YEARS].flatMap((year) =>
  MONTH_LABELS.flatMap((_, m) =>
    LOCATIONS.map(({ id }) => {
      const p = PROFILE[id];
      const t = year - BASE_YEAR + m / 12;
      const season = 1 + 0.07 * Math.cos((2 * Math.PI * (m - 6)) / 12); // winter peak
      const solarOn = id === STORY.solar.location && isFrom(STORY.solar, year, m);
      const solar = solarOn ? p.solarKwh * (1 + 0.25 * Math.cos((2 * Math.PI * m) / 12)) * jitter(0.05) : 0;
      const generatorL = p.generator * LOAD_SHEDDING[year][m] * season * jitter(0.08);
      const generatorKwh = generatorL * GENERATOR_KWH_PER_L;
      // Solar and generators both stand in for grid electricity.
      const demand = p.demand * season * (1 - 0.02 * t) * jitter(0.025);
      const revenue = p.revenue * (1 + 0.045 * t) * (1 + 0.05 * Math.sin((2 * Math.PI * (m + 1)) / 12)) * jitter(0.03);
      const sinceSuppliers = monthIndex(year, m) - monthIndex(STORY.suppliers.year, STORY.suppliers.month);
      const pilot = sinceSuppliers >= 0 ? STORY.suppliers.cut * Math.min(1, (sinceSuppliers + 1) / 3) : 0;
      const scope3Before = revenue * 1.85e-5 * (1 - 0.05 * t) * jitter(0.03);
      const recycling = id === STORY.recycling.location && isFrom(STORY.recycling, year, m) ? STORY.recycling.cut : 0;
      const waterBefore = p.water * (1 + 0.1 * Math.cos((2 * Math.PI * m) / 12)) * (1 - 0.02 * t) * jitter(0.04);
      const hoursWorked = (p.staff + Math.floor(t * 4)) * 176 * jitter(0.02);
      const rates = INCIDENT_RATES[year];
      const perHour = (hoursWorked / 1e6) * incidentFactor(id, year, m);

      return {
        year,
        month: m,
        location: id,
        revenue,
        fleetL: p.fleet * (1 - 0.035 * t) * jitter(0.04),
        petrolL: p.petrol * (1 - 0.02 * t) * (1 + 0.06 * Math.cos((2 * Math.PI * (m - 11)) / 12)) * (1 + (petrolRand() * 2 - 1) * 0.05),
        generatorL,
        gridKwh: Math.max(0, demand - solar - generatorKwh),
        solarKwh: solar,
        generatorKwh,
        waterKl: waterBefore * (1 - recycling),
        waterSavedKl: waterBefore * recycling,
        scope3: scope3Before * (1 - pilot),
        scope3Avoided: scope3Before * pilot,
        hoursWorked,
        mtc: poisson(rates.mtc * perHour),
        lti: poisson(rates.lti * perHour),
        serious: poisson(rates.serious * perHour),
      };
    })
  )
);

// ---------------------------------------------------------------------------
// Selection helpers
// ---------------------------------------------------------------------------

// `month` is 'all' for the full year, or 0-11.
export const select = (year, location, month = 'all') =>
  records.filter(
    (r) => r.year === year && (location === 'all' || r.location === location) && (month === 'all' || r.month === month)
  );

export const sum = (rows, fn) => rows.reduce((t, r) => t + (typeof fn === 'function' ? fn(r) : r[fn]), 0);
export const monthly = (rows, fn) => MONTH_LABELS.map((_, m) => sum(rows.filter((r) => r.month === m), fn));
export const byLocation = (rows, fn) => LOCATIONS.map((l) => sum(rows.filter((r) => r.location === l.id), fn));

export const scope1 = (r) => (r.fleetL + r.generatorL) * EF.diesel + r.petrolL * EF.petrol;
export const scope2 = (r) => r.gridKwh * EF.grid;
export const scope3 = (r) => r.scope3;
export const totalEmissions = (r) => scope1(r) + scope2(r) + scope3(r);
export const generatorEmissions = (r) => r.generatorL * EF.diesel;
export const fleetEmissions = (r) => r.fleetL * EF.diesel;
export const petrolEmissions = (r) => r.petrolL * EF.petrol;
export const solarAvoided = (r) => r.solarKwh * EF.grid;
export const recordables = (r) => r.mtc + r.lti + r.serious;
export const perMillionHours = (rows, fn) => {
  const hours = sum(rows, 'hoursWorked');
  return hours ? (sum(rows, fn) / hours) * 1e6 : 0;
};

// Fuel spend by use, at each month's pump price
export const fuelCosts = {
  fleet: (r) => r.fleetL * fuelPrice('diesel', r.year, r.month),
  generator: (r) => r.generatorL * fuelPrice('diesel', r.year, r.month),
  petrol: (r) => r.petrolL * fuelPrice('petrol', r.year, r.month),
};

export const costs = {
  electricity: (r) => r.gridKwh * PRICES.electricity[r.year],
  fuel: (r) => fuelCosts.fleet(r) + fuelCosts.generator(r) + fuelCosts.petrol(r),
  water: (r) => r.waterKl * PRICES.water[r.year],
  carbonTax: (r) => scope1(r) * TAXABLE_SHARE * PRICES.carbonTax[r.year],
};

// ---------------------------------------------------------------------------
// Targets, initiatives and climate scenarios
// ---------------------------------------------------------------------------

export const TARGETS = {
  emissionsCut: 0.26, // 2030 total emissions vs base year
  gridCut: 0.15, // 2030 grid electricity vs base year
  trifr: 15, // recordable incidents per million hours
};

const ALL_SITES = ['wc', 'ec', 'gp'];

/**
 * Planned initiatives. Each changes only the activity it acts on, at the
 * locations it applies to, so its effect lands in that activity's scope and
 * in proportion to it:
 * - `demandCut`: share of electricity use saved, whether it comes from the
 *   grid or from generators, so Scope 2 and generator Scope 1 fall alike.
 * - `electrify`: share of fleet diesel moved to electric vans, which draw
 *   `kwhPerLitre` from the grid for each litre: Scope 1 falls, Scope 2 rises.
 * - `solarKwh`: yearly output of new panels per location, off the grid.
 * - `wheel`: share of grid electricity bought instead from wind and solar
 *   farms at a contracted price (see OUTLOOK.ppa); zero emissions in
 *   market-based Scope 2.
 * - `cuts`: share of an activity removed: fleet diesel (`fleetL`), petrol
 *   (`petrolL`), generator diesel (`generatorL`), Scope 3 (`scope3`) or
 *   water (`waterKl`).
 * They apply in this order, so two initiatives never save the same litre or
 * kilowatt-hour twice. Effects are at full run-rate, reached two years after
 * the selected year. `scopes` lists the scopes each changes, `capex` the
 * up-front cost per location (R) and `life` the years it lasts.
 */
export const INITIATIVES = [
  {
    id: 'efficiency',
    name: 'LED lighting and HVAC upgrades',
    where: 'All locations',
    locations: ALL_SITES,
    scopes: [1, 2],
    demandCut: 0.12,
    capex: { wc: 1.1e6, ec: 0.7e6, gp: 1.4e6 },
    life: 10,
  },
  {
    id: 'evs',
    name: 'Electric delivery vans',
    where: 'Gauteng and Western Cape',
    locations: ['gp', 'wc'],
    scopes: [1, 2],
    electrify: 0.35,
    kwhPerLitre: 2.2,
    capex: { wc: 9e6, gp: 13e6 },
    life: 8,
  },
  {
    id: 'solar',
    name: 'Rooftop solar and batteries',
    where: 'Gauteng',
    locations: ['gp'],
    scopes: [1, 2],
    solarKwh: 320000,
    cuts: { generatorL: 0.5 },
    capex: { gp: 11e6 },
    life: 15,
  },
  {
    id: 'wheeling',
    name: 'Renewable power purchase',
    where: 'All locations',
    locations: ALL_SITES,
    scopes: [2],
    wheel: 0.5,
    capex: { wc: 0.2e6, ec: 0.2e6, gp: 0.2e6 },
    life: 10,
  },
  {
    id: 'fleet',
    name: 'Fleet telematics and driver training',
    where: 'All locations',
    locations: ALL_SITES,
    scopes: [1],
    cuts: { fleetL: 0.1, petrolL: 0.08 },
    capex: { wc: 0.5e6, ec: 0.4e6, gp: 0.7e6 },
    life: 5,
  },
  {
    id: 'suppliers',
    name: 'Supplier engagement',
    where: 'Key suppliers',
    locations: ALL_SITES,
    scopes: [3],
    cuts: { scope3: 0.1 },
    capex: { wc: 0.25e6, ec: 0.17e6, gp: 0.38e6 },
    life: 5,
  },
  {
    id: 'water',
    name: 'Water recycling',
    where: 'Western Cape',
    locations: ['wc'],
    scopes: [],
    cuts: { waterKl: 0.35 },
    droughtCut: 0.5,
    capex: { wc: 5.2e6 },
    life: 15,
  },
];

// One central pathway for the outlook (illustrative); rates are per year.
// `bau` is each activity's yearly change with no further action, from steady
// efficiency gains; generators stay at the selected year's use, as if
// load-shedding carried on at that level. The power purchase starts at a
// premium to the grid tariff and rises more slowly than it. The carbon price
// and the tariff rise are scenario inputs the visitor can change. None of
// these is a statutory or published rate.
export const OUTLOOK = {
  fuelGrowth: 0.04,
  physicalGrowth: 0.1,
  waterGrowth: 0.07,
  bau: { fleetL: -0.015, petrolL: -0.01, generatorL: 0, gridKwh: -0.01, scope3: -0.007, waterKl: -0.01 },
  ppa: { premium: 1.06, growth: 0.06 },
  discountRate: 0.1,
};
export const DEFAULT_SCENARIO = { carbonPrice: 600, tariffGrowth: 0.1 };
export const SCENARIO_LIMITS = {
  carbonPrice: { min: 200, max: 1500, step: 50 },
  tariffGrowth: { min: 0, max: 0.2, step: 0.01 },
};

// Physical climate exposure per site, sampled from the hazard model (see
// climateHazards.js) at each site's location: ratings 1 (low) to 4 (very
// high) now and by 2030, and days above 30°C a year.
export const RISK_LEVELS = ['Low', 'Medium', 'High', 'Very high'];
const SITE_POINTS = {
  wc: { site: 'Cape Town', lon: 18.42, lat: -33.92 },
  ec: { site: 'Gqeberha', lon: 25.6, lat: -33.96 },
  gp: { site: 'Johannesburg', lon: 28.05, lat: -26.2 },
};
const ratingsAt = (s, period) =>
  Object.fromEntries(HAZARD_TYPES.map((h) => [h.id, rate(h.id, hazardAt(h.id, s.lon, s.lat, period))]));
export const CLIMATE_SITES = Object.fromEntries(
  Object.entries(SITE_POINTS).map(([id, s]) => [
    id,
    {
      ...s,
      ratings: { now: ratingsAt(s, 'now'), 2030: ratingsAt(s, 2030) },
      hotDays: [Math.round(hazardAt('heat', s.lon, s.lat, 'now')), Math.round(hazardAt('heat', s.lon, s.lat, 2030))],
    },
  ])
);
export const siteRating = (id, hazard = 'overall', period = 2030) => {
  const r = CLIMATE_SITES[id].ratings[period];
  return hazard === 'overall' ? Math.max(...Object.values(r)) : r[hazard];
};

// Expected annual losses from physical hazards in the base year (R).
export const HAZARDS = {
  drought: { location: 'wc', loss: 1.1e6 },
  flood: { location: 'ec', loss: 0.75e6 },
};

// ---------------------------------------------------------------------------
// Forecast model: activity by location, so every initiative acts on its own
// activity and every scope, cost and target is computed from the same volumes
// ---------------------------------------------------------------------------

const sitesOf = (location) => (location === 'all' ? ALL_SITES : [location]);
export const appliesAt = (initiative, location) => sitesOf(location).some((l) => initiative.locations.includes(l));
export const capexAt = (initiative, location) => sitesOf(location).reduce((t, l) => t + (initiative.capex[l] || 0), 0);
// The yearly cost of the up-front spend over the initiative's life, as a loan repayment at the discount rate.
const annualised = (initiative, location) => {
  const r = OUTLOOK.discountRate;
  return (capexAt(initiative, location) * r) / (1 - (1 + r) ** -initiative.life);
};

// Each site's yearly volumes in the selected year, the base of its forecast.
// Scope 3 runs at its December rate, so the supplier pilot's full effect
// carries forward.
const baseCache = new Map();
const forecastBase = (year, site) => {
  const key = `${year}-${site}`;
  if (!baseCache.has(key)) {
    const rows = select(year, site);
    const december = rows[rows.length - 1];
    const pilot = december.scope3Avoided / (december.scope3 + december.scope3Avoided);
    baseCache.set(key, {
      fleetL: sum(rows, 'fleetL'),
      petrolL: sum(rows, 'petrolL'),
      generatorL: sum(rows, 'generatorL'),
      gridKwh: sum(rows, 'gridKwh'),
      wheeledKwh: 0,
      scope3: sum(rows, (r) => r.scope3 + r.scope3Avoided) * (1 - pilot),
      waterKl: sum(rows, 'waterKl'),
    });
  }
  return baseCache.get(key);
};

// One initiative's effect on one site's volumes, at `r` of its full run-rate.
const applyInitiative = (v, i, r) => {
  if (i.demandCut) {
    v.gridKwh *= 1 - i.demandCut * r;
    v.generatorL *= 1 - i.demandCut * r;
  }
  if (i.electrify) {
    const moved = v.fleetL * i.electrify * r;
    v.fleetL -= moved;
    v.gridKwh += moved * i.kwhPerLitre;
  }
  if (i.solarKwh) v.gridKwh = Math.max(0, v.gridKwh - i.solarKwh * r);
  if (i.wheel) {
    const moved = v.gridKwh * i.wheel * r;
    v.gridKwh -= moved;
    v.wheeledKwh += moved;
  }
  Object.entries(i.cuts || {}).forEach(([field, cut]) => {
    v[field] *= 1 - cut * r;
  });
};

/** Each site's volumes `k` years after the selected year, with the initiatives in `ids`. */
const projectSites = (year, location, ids, k) => {
  const ramp = Math.min(1, k / 2);
  return sitesOf(location).map((site) => {
    const base = forecastBase(year, site);
    const v = Object.fromEntries(Object.entries(base).map(([field, x]) => [field, x * (1 + (OUTLOOK.bau[field] ?? 0)) ** k]));
    v.site = site;
    INITIATIVES.forEach((i) => {
      if (ids.includes(i.id) && i.locations.includes(site)) applyInitiative(v, i, ramp);
    });
    return v;
  });
};

const scopesOfSite = (v) => [(v.fleetL + v.generatorL) * EF.diesel + v.petrolL * EF.petrol, v.gridKwh * EF.grid, v.scope3];
const scopesOf = (sites) => sites.map(scopesOfSite).reduce((t, s) => t.map((x, i) => x + s[i]), [0, 0, 0]);
const volume = (sites, field) => sum(sites, field);

/** Climate-related running costs of projected volumes, `k` years after the selected year. */
const projectedCosts = (sites, year, k, scenario, location, droughtCut = 0) => {
  const span = TARGET_YEAR - year;
  const carbonPrice = PRICES.carbonTax[year] + ((scenario.carbonPrice - PRICES.carbonTax[year]) * Math.min(k, span)) / span;
  const tariff = PRICES.electricity[year] * (1 + scenario.tariffGrowth) ** k;
  const ppa = PRICES.electricity[year] * OUTLOOK.ppa.premium * (1 + OUTLOOK.ppa.growth) ** k;
  const fuelRise = (1 + OUTLOOK.fuelGrowth) ** k;
  const inScope = (hazard) => location === 'all' || HAZARDS[hazard].location === location;
  const wcWater = sum(sites.filter((v) => v.site === 'wc'), 'waterKl');
  const physical = (1 + OUTLOOK.physicalGrowth) ** k;
  return {
    carbon: scopesOf(sites)[0] * TAXABLE_SHARE * carbonPrice,
    electricity: volume(sites, 'gridKwh') * tariff + volume(sites, 'wheeledKwh') * ppa,
    fuel: ((volume(sites, 'fleetL') + volume(sites, 'generatorL')) * PRICES.diesel[year] + volume(sites, 'petrolL') * PRICES.petrol[year]) * fuelRise,
    drought: inScope('drought')
      ? HAZARDS.drought.loss * physical * (1 - droughtCut) + wcWater * PRICES.water[year] * (1 + OUTLOOK.waterGrowth) ** k
      : 0,
    flood: inScope('flood') ? HAZARDS.flood.loss * physical : 0,
  };
};
const totalCost = (c) => Object.values(c).reduce((t, v) => t + v, 0);
const droughtCutOf = (ids, location, k) =>
  sitesOf(location).includes(HAZARDS.drought.location)
    ? Math.max(0, ...INITIATIVES.filter((i) => ids.includes(i.id) && i.droughtCut).map((i) => i.droughtCut)) * Math.min(1, k / 2)
    : 0;
const costsAt = (year, location, ids, k, scenario) =>
  projectedCosts(projectSites(year, location, ids, k), year, k, scenario, location, droughtCutOf(ids, location, k));

/** The selected initiatives that apply at the location and change emissions (or `field`). */
const countInitiatives = (ids, location, test) => INITIATIVES.filter((i) => ids.includes(i.id) && appliesAt(i, location) && test(i)).length;
const changesGrid = (i) => Boolean(i.demandCut || i.electrify || i.solarKwh || i.wheel);

/**
 * Actuals to the selected year, then a yearly forecast to 2030 with and
 * without initiatives (which ramp in over two years), and a straight-line
 * pathway from the base year to the target. Both forecasts start from the
 * selected year's actual, so the lines join. The 2030 point is the headline
 * forecast on the cards. `scopes` splits each year by scope: actuals, the
 * forecast with initiatives (`planned`) and without (`bau`).
 */
const outlook = ({ year, location, ids, targetCut, actualOf, projectedOf }) => {
  const current = actualOf(select(year, location));
  const base = actualOf(select(BASE_YEAR, location));
  const target = base * (1 - targetCut);
  const span = TARGET_YEAR - BASE_YEAR;

  const path = Array.from({ length: span + 1 }, (_, i) => {
    const y = BASE_YEAR + i;
    const k = y - year;
    const point = { year: y, actual: null, bau: null, planned: null, target: base + ((target - base) * i) / span };
    if (k <= 0) point.actual = actualOf(select(y, location));
    if (k === 0) {
      point.bau = current;
      point.planned = current;
    }
    if (k > 0) {
      point.bau = projectedOf(projectSites(year, location, [], k));
      point.planned = projectedOf(projectSites(year, location, ids, k));
    }
    return point;
  });

  const end = path[path.length - 1];
  return { current, prior: actualOf(select(year - 1, location)), base, projected: end.planned, bau: end.bau, target, onTrack: end.planned <= target, path };
};

const actualScopes = (rows) => [sum(rows, scope1), sum(rows, scope2), sum(rows, scope3)];

export const emissionsOutlook = (year, location, ids) => {
  const o = outlook({
    year,
    location,
    ids,
    targetCut: TARGETS.emissionsCut,
    actualOf: (rows) => sum(rows, totalEmissions),
    projectedOf: (sites) => sum(scopesOf(sites), (v) => v),
  });
  // The same path by scope, for the stacked forecast
  const scopes = o.path.map((p) => {
    const k = p.year - year;
    if (k < 0) return { actual: actualScopes(select(p.year, location)) };
    if (k === 0) {
      const now = actualScopes(select(year, location));
      return { actual: now, bau: now, planned: now };
    }
    return { bau: scopesOf(projectSites(year, location, [], k)), planned: scopesOf(projectSites(year, location, ids, k)) };
  });
  return { ...o, path: o.path.map((p, i) => ({ ...p, scopes: scopes[i] })), initiatives: countInitiatives(ids, location, (i) => i.scopes.length) };
};

export const gridOutlook = (year, location, ids) => ({
  ...outlook({
    year,
    location,
    ids,
    targetCut: TARGETS.gridCut,
    actualOf: (rows) => sum(rows, 'gridKwh'),
    projectedOf: (sites) => volume(sites, 'gridKwh'),
  }),
  initiatives: countInitiatives(ids, location, changesGrid),
});

/** Fuel (diesel and petrol, litres and rand) by 2030 with and without the initiatives. */
export const fuelOutlook = (year, location, ids, scenario = DEFAULT_SCENARIO) => {
  const k = TARGET_YEAR - year;
  const litres = (sites) => volume(sites, 'fleetL') + volume(sites, 'generatorL') + volume(sites, 'petrolL');
  const bauSites = projectSites(year, location, [], k);
  const plannedSites = projectSites(year, location, ids, k);
  const bau = projectedCosts(bauSites, year, k, scenario, location).fuel;
  const planned = projectedCosts(plannedSites, year, k, scenario, location).fuel;
  return {
    bauLitres: litres(bauSites),
    plannedLitres: litres(plannedSites),
    bauCost: bau,
    plannedCost: planned,
    initiatives: countInitiatives(ids, location, (i) => i.demandCut || i.electrify || i.cuts?.fleetL || i.cuts?.generatorL),
  };
};

/**
 * Climate-related costs by year: actuals from the base year to the selected
 * year, then a forecast to 2030 with and without the selected initiatives
 * (which ramp in over two years). Each row of the risk table is one cost
 * component, so the table and the chart always add up. `parts` splits each
 * year into those components: actuals, then the forecast with initiatives;
 * `bauParts` splits the no-further-action forecast the same way.
 *
 * `scenario.carbonPrice` is the carbon price in 2030 (R per tCO2e), reached
 * in a straight line from the selected year's price, and
 * `scenario.tariffGrowth` the yearly rise in electricity tariffs.
 */
export const climateOutlook = (year, location, ids, scenario = DEFAULT_SCENARIO) => {
  const span = TARGET_YEAR - year;
  const inScope = (hazard) => location === 'all' || HAZARDS[hazard].location === location;
  const wcWater = (r) => (r.location === 'wc' ? r.waterKl : 0);

  // Water-stressed site: water bills rise with restrictions, plus expected drought losses.
  const actual = (y) => {
    const r = select(y, location);
    return {
      carbon: sum(r, costs.carbonTax),
      electricity: sum(r, costs.electricity),
      fuel: sum(r, costs.fuel),
      drought: inScope('drought') ? HAZARDS.drought.loss + sum(r, wcWater) * PRICES.water[y] : 0,
      flood: inScope('flood') ? HAZARDS.flood.loss : 0,
    };
  };
  const project = (k, withInitiatives) => (k === 0 ? actual(year) : costsAt(year, location, withInitiatives ? ids : [], k, scenario));

  const now = actual(year);
  const endBau = project(span, false);
  const endPlanned = project(span, true);

  const points = Array.from({ length: TARGET_YEAR - BASE_YEAR + 1 }, (_, i) => {
    const y = BASE_YEAR + i;
    const k = y - year;
    return {
      year: y,
      actual: k <= 0 ? totalCost(actual(y)) : null,
      bau: k >= 0 ? totalCost(project(k, false)) : null,
      planned: k >= 0 ? totalCost(project(k, true)) : null,
      parts: k <= 0 ? actual(y) : project(k, true),
      bauParts: k >= 0 ? project(k, false) : null,
    };
  });

  const risks = [
    { id: 'carbon', name: 'Carbon tax increases', type: 'Transition · Policy', horizon: 'medium' },
    { id: 'electricity', name: 'Electricity tariff increases', type: 'Transition · Market', horizon: 'short' },
    { id: 'fuel', name: 'Fuel price and levy increases', type: 'Transition · Market', horizon: 'short' },
    { id: 'drought', name: 'Drought and water restrictions', type: 'Physical · Chronic', horizon: 'medium', hazard: 'drought' },
    { id: 'flood', name: 'Flood damage and downtime', type: 'Physical · Acute', horizon: 'long', hazard: 'flood' },
  ]
    .filter((r) => !r.hazard || inScope(r.hazard))
    .map((r) => {
      const bau = endBau[r.id];
      const planned = endPlanned[r.id];
      return { ...r, now: now[r.id], bau, planned, lower: bau ? (bau - planned) / bau : 0 };
    });

  const bau2030 = totalCost(endBau);
  const total2030 = totalCost(endPlanned);
  return {
    points,
    risks,
    total2030,
    bau2030,
    avoided2030: bau2030 - total2030,
    lower2030: bau2030 ? (bau2030 - total2030) / bau2030 : 0,
    carbonPrice2030: scenario.carbonPrice,
  };
};

/**
 * Each initiative on its own by 2030 at the location: the change it makes to
 * each scope (negative is a cut), the net tonnes it removes, the running
 * costs it saves a year, its up-front cost spread over its life, and so its
 * net cost per tonne (negative when the savings outweigh the spend).
 */
export const initiativeSummary = (year, location = 'all', scenario = DEFAULT_SCENARIO) => {
  const k = TARGET_YEAR - year;
  const bauSites = projectSites(year, location, [], k);
  const bauScopes = scopesOf(bauSites);
  const bauCost = totalCost(projectedCosts(bauSites, year, k, scenario, location));
  return INITIATIVES.map((i) => {
    const applies = appliesAt(i, location);
    const sites = projectSites(year, location, [i.id], k);
    const byScope = scopesOf(sites).map((v, s) => v - bauScopes[s]);
    const tCO2e = -sum(byScope, (v) => v);
    const saving = bauCost - totalCost(costsAt(year, location, [i.id], k, scenario));
    const yearly = applies ? annualised(i, location) : 0;
    const netCost = yearly - saving;
    return {
      ...i,
      applies,
      byScope,
      tCO2e,
      waterKl: volume(bauSites, 'waterKl') - volume(sites, 'waterKl'),
      upfront: capexAt(i, location),
      saving,
      yearly,
      netCost,
      perTonne: tCO2e > 1 ? netCost / tCO2e : null,
      payback: saving > 0 ? capexAt(i, location) / saving : null,
    };
  });
};

export const PLAN_GOALS = {
  upfront: 'Lowest up-front cost',
  yearly: 'Lowest yearly cost',
};

/**
 * The cheapest set of initiatives that brings the location's 2030 forecast
 * to its target: every combination of the initiatives that cut emissions
 * there is tried, since savings and overlaps make them interact. `goal` is
 * 'upfront' (the least spent before savings) or 'yearly' (the lowest cost a
 * year once savings and the spread up-front cost are counted). When no
 * combination reaches the target, the one that comes closest. Initiatives are
 * listed cheapest per tonne first, the order to start them in.
 */
export const lowestCostPlan = (year, location, scenario = DEFAULT_SCENARIO, goal = 'upfront') => {
  const k = TARGET_YEAR - year;
  const target = sum(select(BASE_YEAR, location), totalEmissions) * (1 - TARGETS.emissionsCut);
  const bauSites = projectSites(year, location, [], k);
  const bau = sum(scopesOf(bauSites), (v) => v);
  const bauCost = totalCost(projectedCosts(bauSites, year, k, scenario, location));
  const candidates = INITIATIVES.filter((i) => i.scopes.length && appliesAt(i, location));

  const options = Array.from({ length: 2 ** candidates.length }, (_, mask) => {
    const chosen = candidates.filter((_, j) => mask & (2 ** j));
    const ids = chosen.map((i) => i.id);
    const emissions = sum(scopesOf(projectSites(year, location, ids, k)), (v) => v);
    const saving = bauCost - totalCost(costsAt(year, location, ids, k, scenario));
    const upfront = sum(chosen, (i) => capexAt(i, location));
    const yearly = sum(chosen, (i) => annualised(i, location)) - saving;
    return { ids, emissions, saving, upfront, yearly, meets: emissions <= target };
  });
  const cost = (o) => (goal === 'yearly' ? [o.yearly, o.upfront] : [o.upfront, o.yearly]);
  const better = (a, b) => {
    if (a.meets !== b.meets) return a.meets;
    if (!a.meets) return a.emissions < b.emissions - 1e-6;
    const [a1, a2] = cost(a);
    const [b1, b2] = cost(b);
    return a1 < b1 - 1 || (Math.abs(a1 - b1) <= 1 && a2 < b2);
  };
  const best = options.reduce((a, b) => (better(b, a) ? b : a));
  const perTonne = Object.fromEntries(initiativeSummary(year, location, scenario).map((i) => [i.id, i.perTonne ?? Infinity]));
  return {
    ...best,
    ids: [...best.ids].sort((a, b) => perTonne[a] - perTonne[b]),
    goal,
    target,
    bau,
    cut: bau - best.emissions,
    gap: best.emissions - target,
  };
};

/** Emissions exposed to carbon pricing (Scope 1 and 2) per location, now and by 2030 with the initiatives. */
export const carbonExposure = (year, ids) =>
  LOCATIONS.map((l) => {
    const rows = select(year, l.id);
    const [s1, s2] = scopesOf(projectSites(year, l.id, ids, TARGET_YEAR - year));
    return { ...l, scope1: sum(rows, scope1), scope2: sum(rows, scope2), now: sum(rows, scope1) + sum(rows, scope2), planned: s1 + s2 };
  });

/** Which activities an initiative changes, for linking it to charts and costs. */
export const initiativeTouches = (i) => ({
  grid: changesGrid(i),
  fuel: Boolean(i.demandCut || i.electrify || i.cuts?.fleetL || i.cuts?.petrolL || i.cuts?.generatorL),
  electricity: changesGrid(i),
  carbon: i.scopes.includes(1),
  exposure: i.scopes.includes(1) || i.scopes.includes(2),
  water: Boolean(i.cuts?.waterKl || i.droughtCut),
});
export const initiativesTouching = (what) => INITIATIVES.filter((i) => initiativeTouches(i)[what]).map((i) => i.id);

// ---------------------------------------------------------------------------
// Formatting
// ---------------------------------------------------------------------------

const MINUS = '−';

export const fmt = {
  tonnes: (n, short = false) =>
    n >= 1000 ? `${(n / 1000).toFixed(short ? 1 : 2)}K` : Math.round(n).toLocaleString('en-GB'),
  rand: (n, short = false) => {
    const abs = Math.abs(n);
    const sign = n < 0 ? '-' : '';
    if (abs >= 999500) return `${sign}R${(abs / 1e6).toFixed(short || abs >= 1e7 ? 1 : 2)}m`;
    if (abs >= 1e3) return `${sign}R${Math.round(abs / 1e3).toLocaleString('en-GB')}k`;
    return `${sign}R${Math.round(abs)}`;
  },
  mwh: (kwh) => Math.round(kwh / 1000).toLocaleString('en-GB'),
  kl: (n, short = false) => (n >= 10000 || (short && n >= 1000) ? `${(n / 1000).toFixed(1)}K` : Math.round(n).toLocaleString('en-GB')),
  pct: (n, digits = 1) => `${n.toFixed(digits)}%`,
  movement: (n) => `${n > 0 ? '+' : ''}${n.toFixed(2)}`,
  rate: (n) => n.toFixed(2),
  count: (n) => Math.round(n).toLocaleString('en-GB'),
  // Signed change for insights and cards: "+4.2%", "−3.9%".
  signedPct: (n, digits = 1) => `${n > 0 ? '+' : n < 0 ? MINUS : ''}${Math.abs(n).toFixed(digits)}%`,
  signed: (n, format) => `${n > 0 ? '+' : n < 0 ? MINUS : ''}${format(Math.abs(n))}`,
};
