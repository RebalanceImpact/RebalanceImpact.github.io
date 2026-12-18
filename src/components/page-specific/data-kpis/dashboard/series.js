import { COLORS, PALETTE, scope1, scope2, scope3 } from '../../../../data/demoDashboard';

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

// Climate-related cost components, stacked bottom first: transition costs in
// greens, physical losses in kaba and indigo. `risk` links each to its risk
// table row, and `initiatives` lists the initiatives that reduce it.
export const COST_PARTS = [
  { risk: 'fuel', name: 'Fuel', color: PALETTE.pine, initiatives: ['fleet'] },
  { risk: 'electricity', name: 'Electricity', color: PALETTE.rokusho, initiatives: ['solar'] },
  { risk: 'carbon', name: 'Carbon tax', color: PALETTE.byakuroku, initiatives: ['fleet'] },
  { risk: 'drought', name: 'Drought & water', color: PALETTE.kaba, initiatives: ['water'] },
  { risk: 'flood', name: 'Flooding', color: PALETTE.indigo, initiatives: [] },
];

// How the insights name each planned initiative in a sentence, with and
// without its location.
export const INITIATIVE_PHRASES = {
  solar: 'rooftop solar at Gauteng',
  fleet: 'the fleet efficiency programme',
  suppliers: 'supplier engagement',
  water: 'water recycling at Western Cape',
};
export const INITIATIVE_SHORT = {
  solar: 'rooftop solar there',
  fleet: 'the fleet efficiency programme',
  suppliers: 'supplier engagement',
  water: 'water recycling there',
};

// Business view: money in is green and money out is red-brown, largest first.
export const CLIENT_COLORS = [PALETTE.pine, PALETTE.rokusho, PALETTE.celadon, PALETTE.byakuroku];
export const EXPENSE_COLORS = [PALETTE.deepBengara, PALETTE.bengara, PALETTE.kaba, PALETTE.ochre, PALETTE.araigaki];
export const AGEING_COLORS = [PALETTE.pine, PALETTE.ochre, PALETTE.bengara];
