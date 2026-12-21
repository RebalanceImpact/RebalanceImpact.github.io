import StatCard from './StatCard';

const LegendKey = ({ item, shape }) => {
  if (shape === 'square' || item.stack) return <span className="h-2.5 w-2.5 rounded-[2px]" style={{ backgroundColor: item.color }} />;
  if (item.dotted) return <span className="w-4 border-t-[3px] border-dotted" style={{ borderColor: item.color }} />;
  if (item.dashed) return <span className="w-4 border-t border-dashed" style={{ borderColor: item.color }} />;
  return <span className={`w-4 rounded-full ${item.thin ? 'h-px' : 'h-0.5'}`} style={{ backgroundColor: item.color }} />;
};

/**
 * Series legend. With `onSelect`, each item is a toggle that highlights that
 * series (`selected` is its name) across the linked charts, unless the item
 * sets `selectable: false`.
 */
export const Legend = ({ items, shape = 'line', selected = null, onSelect }) => (
  <ul className="mb-3 flex flex-wrap gap-x-1 gap-y-1 text-xs text-charcoal-light">
    {items.map((item) =>
      onSelect && item.selectable !== false ? (
        <li key={item.name}>
          <button
            type="button"
            onClick={() => onSelect(selected === item.name ? null : item.name)}
            aria-pressed={selected === item.name}
            className={`flex items-center gap-1.5 rounded-sm px-1.5 py-0.5 transition-colors hover:bg-sand-light focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
              selected === item.name ? 'bg-sand-light font-semibold text-forest-deep' : ''
            } ${selected && selected !== item.name ? 'opacity-50' : ''}`}
          >
            <LegendKey item={item} shape={shape} />
            {item.name}
          </button>
        </li>
      ) : (
        <li key={item.name} className="flex items-center gap-1.5 px-1.5 py-0.5">
          <LegendKey item={item} shape={shape} />
          {item.name}
        </li>
      )
    )}
  </ul>
);

/** A chart or table panel: a white sheet with a hairline edge. `note` is the period it covers. */
export const Panel = ({ title, note, actions, children, className = '' }) => (
  <section className={`min-w-0 rounded-md border border-forest-deep/10 bg-white p-4 md:p-5 ${className}`}>
    <div className="mb-3 flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
      <div className="min-w-0">
        <h3 className="font-sans text-sm font-bold text-forest-deep md:text-base">{title}</h3>
        {note && <p className="text-xs text-charcoal-light">{note}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
    {children}
  </section>
);

export const Segmented = ({ label, options, value, onChange, size = 'default' }) => (
  <div role="group" aria-label={label} className="inline-flex flex-wrap gap-0.5 rounded-md border border-forest-deep/15 bg-white p-0.5">
    {options.map((o) => {
      const on = value === o.value;
      return (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          aria-pressed={on}
          className={`rounded-sm font-semibold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
            size === 'small' ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-xs md:text-sm'
          } ${on ? 'bg-forest-deep text-cream' : 'text-charcoal-light hover:bg-sand-light hover:text-forest-deep'}`}
        >
          {o.label}
        </button>
      );
    })}
  </div>
);

/** A small on/off switch with its label, e.g. to add previous years to a chart. */
export const Toggle = ({ label, on, onChange }) => (
  <button
    type="button"
    role="switch"
    aria-checked={on}
    onClick={() => onChange(!on)}
    className={`inline-flex items-center gap-2 rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
      on ? 'border-forest-deep/30 bg-sand-light text-forest-deep' : 'border-forest-deep/15 bg-white text-charcoal-light hover:text-forest-deep'
    }`}
  >
    <span className={`relative h-3.5 w-6 flex-shrink-0 rounded-full transition-colors ${on ? 'bg-forest' : 'bg-forest-deep/20'}`} aria-hidden="true">
      <span className={`absolute top-0.5 h-2.5 w-2.5 rounded-full bg-white transition-transform duration-200 ${on ? 'translate-x-3' : 'translate-x-0.5'}`} />
    </span>
    {label}
  </button>
);

/** A removable chip showing an active cross-filter (e.g. a client or scope). */
export const FilterChip = ({ label, onClear }) => (
  <button
    type="button"
    onClick={onClear}
    className="inline-flex items-center gap-1.5 rounded-sm bg-sand-light px-2.5 py-1 text-xs font-semibold text-forest-deep ring-1 ring-forest-deep/15 transition-colors hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
  >
    <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
    {label}
    <span aria-hidden="true">×</span>
    <span className="sr-only">Clear filter</span>
  </button>
);

/**
 * Headline figures as one ribbon with hairline rules between them. The hero
 * card (first) spans two columns on a dark ground so it carries the eye.
 */
export const KpiRibbon = ({ cards }) => (
  <div className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-forest-deep/10 bg-forest-deep/10 @3xl:grid-cols-6">
    {cards.map((c) => (
      <StatCard key={c.id} {...c} />
    ))}
  </div>
);

// Panel widths on a 12-column grid, so rows can be uneven (8 and 4, 7 and 5):
// [from 42rem of dashboard width, from 48rem]. Narrower, panels stack.
const SIZES = {
  main: [12, 8],
  side: [6, 4],
  wide: [6, 7],
  narrow: [6, 5],
  half: [6, 6],
  full: [12, 12],
};

// Written out in full so Tailwind generates every class fitRows can give.
const SPAN_2XL = { 6: '@2xl:col-span-6', 12: '@2xl:col-span-12' };
const SPAN_3XL = {
  4: '@3xl:col-span-4',
  5: '@3xl:col-span-5',
  6: '@3xl:col-span-6',
  7: '@3xl:col-span-7',
  8: '@3xl:col-span-8',
  9: '@3xl:col-span-9',
  10: '@3xl:col-span-10',
  11: '@3xl:col-span-11',
  12: '@3xl:col-span-12',
};

/**
 * Places the spans in order, as the grid does, and widens the last panel of
 * any row that would otherwise leave a gap. Without this, a panel can sit
 * alone at half width, e.g. on a laptop where the page's side menu and the
 * guide leave the dashboard narrow.
 */
const fitRows = (spans) => {
  const out = [...spans];
  let used = 0;
  spans.forEach((span, i) => {
    if (used + span > 12) {
      out[i - 1] += 12 - used;
      used = 0;
    }
    used += span;
  });
  if (out.length) out[out.length - 1] += 12 - used;
  return out;
};

/**
 * Shared layout for every tab: the headline ribbon, anything that sits under
 * it (`before`, e.g. scenario controls), then the panels. Panels are keyed by
 * `id`, not title, so a chart stays mounted and animates when its title
 * changes with the period.
 */
export const Report = ({ cards, panels, before }) => {
  const sizes = panels.map((p) => SIZES[p.size] || SIZES.half);
  const at2xl = fitRows(sizes.map((s) => s[0]));
  const at3xl = fitRows(sizes.map((s) => s[1]));
  return (
    <div className="@container space-y-4">
      <KpiRibbon cards={cards} />
      {before}
      <div className="grid gap-4 @2xl:grid-cols-12">
        {panels.map((p, i) => (
          <Panel key={p.id} title={p.title} note={p.note} actions={p.actions} className={`${SPAN_2XL[at2xl[i]]} ${SPAN_3XL[at3xl[i]]}`}>
            {p.body}
          </Panel>
        ))}
      </div>
    </div>
  );
};
