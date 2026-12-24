import { COLORS, PALETTE, scope1, scope2, scope3, fuelCosts, initiativesTouching, fmt } from '../../../../data/demoDashboard';

// Series shared by the charts and the insights. Colour follows the series in
// a fixed order (pine, celadon, kaba), never its rank.
export const SCOPES = [
  { name: 'Scope 1', fn: scope1, color: COLORS.first },
  { name: 'Scope 2', fn: scope2, color: COLORS.second },
  { name: 'Scope 3', fn: scope3, color: COLORS.third },
];

export const SOURCES = [
  { name: 'Grid electricity', fn: 'gridKwh', color: COLORS.first },
  { name: 'Solar PV', noun: 'Solar output', fn: 'solarKwh', color: COLORS.second, better: 'higher' },
  { name: 'Generators', noun: 'Generator output', fn: 'generatorKwh', color: COLORS.third },
];

export const INCIDENT_TYPES = [
  { name: 'Medical treatment cases', fn: 'mtc', color: COLORS.first },
  { name: 'Lost time injuries', fn: 'lti', color: COLORS.second },
  { name: 'Serious injuries', fn: 'serious', color: COLORS.third },
];

// Diesel and petrol by use, stacked bottom first, in litres or rand.
/** A name inside a sentence: first letter lowercased, unless it starts with "Scope" or an acronym such as LED. */
export const inSentence = (name) => (/^(Scope|[A-Z]{2,})/.test(name) ? name : name.charAt(0).toLowerCase() + name.slice(1));

export const FUELS = [
  { name: 'Fleet diesel', color: COLORS.first, fn: { litres: (r) => r.fleetL, cost: fuelCosts.fleet } },
  { name: 'Petrol', color: COLORS.second, fn: { litres: (r) => r.petrolL, cost: fuelCosts.petrol } },
  { name: 'Generator diesel', color: COLORS.third, fn: { litres: (r) => r.generatorL, cost: fuelCosts.generator } },
];

// Climate-related cost components, stacked bottom first: transition costs in
// greens, physical losses in kaba and indigo. `risk` links each to its risk
// table row, and `initiatives` lists the initiatives that change it.
export const COST_PARTS = [
  { risk: 'fuel', name: 'Fuel', color: PALETTE.pine, initiatives: initiativesTouching('fuel') },
  { risk: 'electricity', name: 'Electricity', color: PALETTE.rokusho, initiatives: initiativesTouching('electricity') },
  { risk: 'carbon', name: 'Carbon tax', color: PALETTE.byakuroku, initiatives: initiativesTouching('carbon') },
  { risk: 'drought', name: 'Drought & water', color: PALETTE.kaba, initiatives: initiativesTouching('water') },
  { risk: 'flood', name: 'Flooding', color: PALETTE.indigo, initiatives: [] },
];

/**
 * What an initiative changes by 2030, scope by scope: only the scopes it acts
 * on, with a rise (e.g. electric vans charging from the grid) shown as such.
 */
export const scopeChanges = (i) =>
  i.byScope
    .map((v, s) => ({ scope: s + 1, v }))
    .filter((c) => Math.abs(c.v) >= 0.5)
    .map((c) => ({ ...c, text: `Scope ${c.scope} ${c.v > 0 ? '+' : '−'}${fmt.count(Math.abs(c.v))} t` }));

// How the insights name each planned initiative in a sentence, with and
// without its location.
export const INITIATIVE_PHRASES = {
  efficiency: 'LED lighting and HVAC upgrades',
  evs: 'electric delivery vans at Gauteng and Western Cape',
  solar: 'rooftop solar and batteries at Gauteng',
  wheeling: 'the renewable power purchase',
  fleet: 'fleet telematics and driver training',
  suppliers: 'supplier engagement',
  water: 'water recycling at Western Cape',
};
export const INITIATIVE_SHORT = {
  efficiency: 'LED lighting and HVAC upgrades',
  evs: 'electric delivery vans there',
  solar: 'rooftop solar and batteries there',
  wheeling: 'the renewable power purchase',
  fleet: 'fleet telematics and driver training',
  suppliers: 'supplier engagement',
  water: 'water recycling there',
};
// Short names, for lists of several initiatives in one sentence.
export const INITIATIVE_BRIEF = {
  efficiency: 'LED and HVAC upgrades',
  evs: 'electric vans',
  solar: 'rooftop solar',
  wheeling: 'renewable power purchase',
  fleet: 'fleet telematics',
  suppliers: 'supplier engagement',
  water: 'water recycling',
};

// Business view: money in is green and money out is red-brown, largest first.
export const CLIENT_COLORS = [PALETTE.pine, PALETTE.rokusho, PALETTE.celadon, PALETTE.byakuroku];
export const EXPENSE_COLORS = [PALETTE.deepBengara, PALETTE.bengara, PALETTE.kaba, PALETTE.ochre, PALETTE.araigaki];
export const AGEING_COLORS = [PALETTE.pine, PALETTE.ochre, PALETTE.bengara];
