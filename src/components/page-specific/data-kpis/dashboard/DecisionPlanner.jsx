import { useId } from 'react';
import { PALETTE, fmt } from '../../../../data/demoDashboard';
import { DECISIONS, forecastMonths, ifYou, IfYou } from '../../../../data/businessDecisions';
import TrendChart from './TrendChart';
import { Legend, Segmented, Report } from './ui';

// Doing nothing in grey, the two options in pine and ochre.
const OPTION_COLORS = [PALETTE.grey, PALETTE.pine, PALETTE.ochre];
const MINUS = '−';
const signedRand = (v) => `${v > 0 ? '+' : v < 0 ? MINUS : ''}${fmt.rand(Math.abs(v))}`;

const RangeInput = ({ input, value, onChange }) => {
  const id = useId();
  return (
    <div className="min-w-0">
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-xs font-semibold text-charcoal">
          {input.label}
        </label>
        <output htmlFor={id} className="font-display text-lg leading-none text-forest-deep tabular-nums">
          {input.format(value)}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={input.min}
        max={input.max}
        step={input.step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-valuetext={input.format(value)}
        className="mt-2 w-full cursor-pointer accent-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      />
    </div>
  );
};

const ChoiceInput = ({ input, value, onChange }) => (
  <div className="min-w-0">
    <p className="mb-1.5 text-xs font-semibold text-charcoal">{input.label}</p>
    <Segmented label={input.label} size="small" value={value} onChange={onChange} options={input.options.map((o) => ({ value: o, label: input.format(o) }))} />
  </div>
);

const OptionCard = ({ option, color, index, best, focused, none, onFocus, when }) => {
  const isNone = option.id === 'none';
  return (
    <button
      type="button"
      onClick={() => onFocus(focused ? null : option.id)}
      aria-pressed={focused}
      className={`relative flex h-full flex-col rounded-md border p-3.5 pl-4 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
        focused ? 'border-forest-deep/35 bg-sand-light' : 'border-forest-deep/10 bg-white hover:border-forest-deep/25'
      }`}
    >
      <span className="absolute inset-y-0 left-0 w-1 rounded-l-md" style={{ backgroundColor: color }} aria-hidden="true" />
      <span className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-bold text-forest-deep">{option.name}</span>
        {best && <span className="rounded-sm bg-forest px-1.5 py-0.5 text-[11px] font-semibold text-cream">Best over two years</span>}
      </span>
      <span className="mt-0.5 text-xs text-charcoal-light">{isNone ? 'The forecast with no change' : `Option ${index}`}</span>
      <span className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 text-xs">
        <span>
          <span className="block text-charcoal-light">Profit, 2026–27</span>
          <span className="block text-base font-semibold text-charcoal tabular-nums">{fmt.rand(option.profitTotal)}</span>
          {!isNone && (
            <span className={`block font-semibold tabular-nums ${option.profitChange >= 0 ? 'text-forest' : 'text-accent'}`}>{signedRand(option.profitChange)}</span>
          )}
        </span>
        <span>
          <span className="block text-charcoal-light">Cash, Dec 2027</span>
          <span className="block text-base font-semibold text-charcoal tabular-nums">{fmt.rand(option.cashEnd)}</span>
          {!isNone && (
            <span className={`block font-semibold tabular-nums ${option.cashChange >= 0 ? 'text-forest' : 'text-accent'}`}>{signedRand(option.cashChange)}</span>
          )}
        </span>
      </span>
      {!isNone && (
        <span className="mt-2.5 border-t border-forest-deep/10 pt-2 text-xs text-charcoal">
          {option.tied.value >= 1000
            ? `Up to ${fmt.rand(option.tied.value)} less cash than ${ifYou(none.name)} (${when(option.tied.t)}). `
            : `Never less cash than ${ifYou(none.name)}. `}
          {option.ahead === null
            ? 'Behind on cash all the way to December 2027.'
            : option.ahead === 0 || option.tied.value < 1000
              ? 'Ahead on cash from the start.'
              : `Ahead from ${when(option.ahead)}.`}
          {option.below !== null && <span className="font-semibold text-accent"> Cash falls below one month’s costs in {when(option.below)}.</span>}
        </span>
      )}
    </button>
  );
};

/** The verdict in two or three plain sentences, from the outcome. */
const verdict = (o) => {
  const { best, richest, none, options, when } = o;
  if (best.id === 'none') {
    const top = options.reduce((a, b) => (b.profitTotal > a.profitTotal ? b : a));
    const cash = top.cashChange > 1000 ? ` you would have ${fmt.rand(top.cashChange)} more in the bank by December 2027, but` : '';
    return `“${none.name}” comes out best: neither option adds profit over two years. ${IfYou(top.name)},${cash} you would make ${fmt.rand(
      -top.profitChange
    )} less profit.`;
  }
  const other = options.find((x) => x.id !== best.id);
  let text = `The most profit comes ${ifYou(best.name)}: ${fmt.rand(best.profitChange)} more over two years than ${ifYou(none.name)}.`;
  if (other.cashEnd > best.cashEnd + 1000 && other.profitChange > 0) {
    const sooner = other.ahead !== null && (best.ahead === null || other.ahead < best.ahead);
    text += ` ${IfYou(other.name)}, you make ${fmt.rand(best.profitTotal - other.profitTotal)} less but have ${fmt.rand(
      other.cashEnd - best.cashEnd
    )} more in the bank by December 2027${sooner ? `, and you are ahead on cash from ${when(other.ahead)}` : ''}.`;
  } else if (other.profitChange > 0) {
    text += ` ${IfYou(other.name)}, you make ${fmt.rand(other.profitChange)} more than ${ifYou(none.name)}, ${fmt.rand(best.profitTotal - other.profitTotal)} less than the best.`;
  } else if (other.profitChange < -1000) {
    text += ` ${IfYou(other.name)}, you make ${fmt.rand(-other.profitChange)} less than ${ifYou(none.name)}.`;
  }
  if (richest.id !== best.id) text += ` ${IfYou(richest.name)}, you would make more, but cash falls below one month’s costs in ${when(richest.below)}.`;
  return text;
};

/**
 * Decisions & Forecast tab: pick a decision, set its numbers, and compare two
 * options with doing nothing over 2026 and 2027, on profit and on cash. The
 * cards above follow the option in focus (the best, until another is chosen).
 */
const DecisionPlanner = ({ outcome, onDecision, onInput, focus, onFocus }) => {
  const { decision, values, none, all, best, buffer, when } = outcome;
  const shown = all.find((o) => o.id === focus) || best;
  const against = `against “${none.name}”`;
  const colorOf = (o) => OPTION_COLORS[all.indexOf(o)];

  const lines = [
    ...all.map((o, i) => ({ id: o.id, name: o.name, color: OPTION_COLORS[i], dashed: i === 0, values: o.cash })),
    { id: 'buffer', name: 'One month’s costs', color: PALETTE.kaba, dashed: true, thin: true, selectable: false, values: forecastMonths.map(() => buffer) },
  ];
  const maxProfit = Math.max(...all.map((o) => o.profitTotal), 1);

  return (
    <Report
      cards={[
        {
          id: 'option',
          hero: true,
          label: shown === best ? 'Best over two years' : 'Option in focus',
          text: shown.name,
          context:
            shown.id !== 'none'
              ? `${signedRand(shown.profitChange)} profit ${against}`
              : best.id === 'none'
                ? 'Neither option adds profit while keeping cash safe'
                : 'The forecast with no change',
        },
        { id: 'profit', label: 'Profit, 2026–27', value: shown.profitTotal, format: (v) => fmt.rand(v), context: shown.id === 'none' ? 'Before tax' : `Before tax · ${signedRand(shown.profitChange)}` },
        { id: 'cash', label: 'Cash, December 2027', value: shown.cashEnd, format: (v) => fmt.rand(v), context: shown.id === 'none' ? 'After tax and dividends' : `After tax and dividends · ${signedRand(shown.cashChange)}` },
        {
          id: 'tied',
          label: 'Most cash behind',
          value: shown.tied.value,
          format: (v) => fmt.rand(v),
          context: shown.id === 'none' ? 'The option all others are measured against' : shown.tied.value >= 1000 ? `${when(shown.tied.t)}, ${against}` : `Never behind “${none.name}”`,
        },
        {
          id: 'low',
          label: 'Lowest cash',
          value: shown.low.value,
          format: (v) => fmt.rand(v),
          context: `${when(shown.low.t)} · ${shown.below === null ? 'above' : 'below'} one month’s costs of ${fmt.rand(buffer)}`,
        },
      ]}
      panels={[
        {
          id: 'decision',
          size: 'full',
          title: 'Your decision',
          note: 'Pick a decision, change its numbers, and compare the options with doing nothing',
          body: (
            <div className="space-y-4">
              <Segmented label="Decision" value={decision.id} onChange={onDecision} options={DECISIONS.map((d) => ({ value: d.id, label: d.label }))} />
              <p className="max-w-3xl text-base leading-relaxed text-charcoal">{outcome.question}</p>
              <div className="grid gap-x-8 gap-y-4 rounded-md bg-sand-light/60 p-4 @2xl:grid-cols-2 @5xl:grid-cols-4">
                {decision.inputs.map((input) =>
                  input.type === 'range' ? (
                    <RangeInput key={input.id} input={input} value={values[input.id]} onChange={(v) => onInput(input.id, v)} />
                  ) : (
                    <ChoiceInput key={input.id} input={input} value={values[input.id]} onChange={(v) => onInput(input.id, v)} />
                  )
                )}
              </div>
              <div className="grid gap-3 @3xl:grid-cols-3">
                {all.map((o, i) => (
                  <OptionCard
                    key={o.id}
                    option={o}
                    index={i}
                    color={colorOf(o)}
                    best={o.id === best.id}
                    focused={focus === o.id}
                    none={none}
                    onFocus={onFocus}
                    when={when}
                  />
                ))}
              </div>
              <p className="max-w-4xl text-sm leading-relaxed text-charcoal">{verdict(outcome)}</p>
            </div>
          ),
        },
        {
          id: 'cash',
          size: 'main',
          title: 'Cash in the bank, 2026 and 2027',
          note: 'Month-end balance after tax and dividends · click an option to focus on it',
          body: (
            <>
              <Legend
                items={lines}
                selected={focus ? all.find((o) => o.id === focus)?.name : null}
                onSelect={(name) => onFocus(name ? all.find((o) => o.name === name)?.id ?? null : null)}
              />
              <TrendChart
                labels={forecastMonths}
                series={lines}
                format={(v, short) => fmt.rand(v, short)}
                fitted
                highlight={focus}
                height={240}
                ariaLabel={`Month-end cash for each option, ${forecastMonths[0].long} to ${forecastMonths[forecastMonths.length - 1].long}`}
              />
              <p className="mt-2 text-xs text-charcoal-light">
                Cash dips each March for the dividend and each February and August for provisional tax. The red dashed line is one month’s costs, the
                least to keep in the bank.
              </p>
            </>
          ),
        },
        {
          id: 'profit',
          size: 'side',
          title: 'Profit before tax, 2026–27',
          note: `Against “${none.name}”`,
          body: (
            <ul className="space-y-3">
              {all.map((o) => (
                <li key={o.id}>
                  <button
                    type="button"
                    onClick={() => onFocus(focus === o.id ? null : o.id)}
                    aria-pressed={focus === o.id}
                    className={`-m-1 block w-full rounded-sm p-1 text-left transition-opacity hover:bg-cream focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      focus && focus !== o.id ? 'opacity-45' : ''
                    }`}
                  >
                    <span className="mb-1 flex items-baseline justify-between gap-2 text-sm">
                      <span className="font-medium text-charcoal">{o.name}</span>
                      <span className="text-xs font-semibold text-charcoal tabular-nums">{fmt.rand(o.profitTotal)}</span>
                    </span>
                    <span
                      className="block h-2.5 rounded-r-[3px] transition-[width] duration-500 ease-ink"
                      style={{ width: `${Math.max(0, (o.profitTotal / maxProfit) * 100)}%`, backgroundColor: colorOf(o) }}
                    />
                    {o.id !== 'none' && (
                      <span className={`mt-0.5 block text-xs font-semibold tabular-nums ${o.profitChange >= 0 ? 'text-forest' : 'text-accent'}`}>
                        {signedRand(o.profitChange)}
                      </span>
                    )}
                  </button>
                </li>
              ))}
              <li className="border-t border-forest-deep/10 pt-3 text-xs leading-relaxed text-charcoal-light">
                From the December 2025 run-rate: fees held unless the decision changes them, costs up 6.5% each January, each client paying in its
                current debtor days, tax at 27%.
              </li>
            </ul>
          ),
        },
      ]}
    />
  );
};

export default DecisionPlanner;
