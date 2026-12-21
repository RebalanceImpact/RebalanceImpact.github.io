import { ArrowDownRight, ArrowUpRight, CheckCircle2, Minus, XCircle } from 'lucide-react';
import { fmt } from '../../../../data/demoDashboard';
import { AnimatedNumber, useTweened } from './motion';

const SPARK_W = 120;
const SPARK_H = 32;

/** Small trend line for the hero card; the selected point is marked. */
const Spark = ({ values, selected, label }) => {
  const shown = useTweened(values);
  const lo = Math.min(...shown);
  const hi = Math.max(...shown);
  const x = (i) => 3 + (i / (shown.length - 1 || 1)) * (SPARK_W - 6);
  const y = (v) => SPARK_H - 4 - ((v - lo) / (hi - lo || 1)) * (SPARK_H - 8);
  const d = shown.map((v, i) => `${i ? 'L' : 'M'}${x(i)},${y(v)}`).join('');
  return (
    <svg width={SPARK_W} height={SPARK_H} className="flex-shrink-0" role="img" aria-label={label}>
      <path d={d} fill="none" stroke="#A5BA93" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
      {selected !== null && selected !== undefined && shown[selected] !== undefined && (
        <circle cx={x(selected)} cy={y(shown[selected])} r="3.5" fill="#EC8254" stroke="#1B3F2B" strokeWidth="1.5" />
      )}
    </svg>
  );
};

/**
 * Change against a comparison period. The arrow follows the direction; its
 * colour says whether that is good (`better` is 'lower' or 'higher').
 */
const Delta = ({ change, dark }) => {
  const { value, better = 'lower', unit = '%', against } = change;
  const flat = Math.abs(value) < 0.05;
  const good = better === 'lower' ? value < 0 : value > 0;
  const Icon = flat ? Minus : value > 0 ? ArrowUpRight : ArrowDownRight;
  const tone = flat ? 'text-charcoal-light' : good ? 'text-forest' : 'text-accent';
  const darkIcon = flat ? 'text-sand-light/70' : good ? 'text-byakuroku' : 'text-accent-soft';
  const text = unit === '%' ? fmt.signedPct(value) : `${fmt.signed(value, (v) => v.toFixed(1))} pts`;
  return (
    <span className={`mt-1.5 inline-flex flex-wrap items-center gap-x-1 text-xs font-semibold tabular-nums ${dark ? 'text-cream' : tone}`}>
      <Icon className={`h-3.5 w-3.5 flex-shrink-0 ${dark ? darkIcon : ''}`} aria-hidden="true" />
      {flat ? 'No change' : text}
      <span className={`font-normal ${dark ? 'text-sand-light/75' : 'text-charcoal-light'}`}>vs {against}</span>
    </span>
  );
};

const Status = ({ status, dark }) => (
  <span
    className={`mt-1.5 inline-flex items-center gap-1 text-xs font-semibold ${
      dark ? 'text-cream' : status ? 'text-forest' : 'text-accent'
    }`}
  >
    {status ? <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" /> : <XCircle className="h-3.5 w-3.5" aria-hidden="true" />}
    {status ? 'On track' : 'Off track'}
  </span>
);

/**
 * Headline figure. `value` counts to each new number through `format`, or
 * `text` shows as given. `change` adds a coloured direction marker against a
 * comparison period, `status` (true or false) an on-track marker. The `hero`
 * card is the dark, double-width one; `spark` ({ values, selected }) draws its
 * trend. With `onSelect` the card is a toggle (e.g. to highlight a series),
 * and `color` shows the series it stands for.
 */
const StatCard = ({ label, value, format = (v) => String(v), text, context, change, status, hero = false, spark, color, onSelect, selected = false }) => {
  const Root = onSelect ? 'button' : 'div';
  // A name rather than a figure, e.g. an option, wraps in a smaller size
  const long = typeof text === 'string' && text.length > 14;
  return (
    <Root
      type={onSelect ? 'button' : undefined}
      onClick={onSelect}
      aria-pressed={onSelect ? selected : undefined}
      className={`relative flex min-w-0 flex-col items-start text-left transition-colors duration-200 ${
        hero ? 'col-span-2 bg-forest-deep p-5 text-cream' : `p-4 ${selected ? 'bg-sand-light' : 'bg-white'}`
      } ${onSelect ? 'cursor-pointer hover:bg-sand-light focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent' : ''}`}
    >
      {selected && <span className="absolute inset-x-0 top-0 h-0.5 bg-accent" aria-hidden="true" />}
      {/* The trend line sits beside the label, so a long figure below never runs into it */}
      <span className="flex w-full items-start justify-between gap-3">
        <span className={`flex min-w-0 items-center gap-1.5 text-sm font-semibold ${hero ? 'text-sand-light' : 'text-forest-deep'}`}>
          {color && <span className="h-2.5 w-2.5 flex-shrink-0 rounded-[2px]" style={{ backgroundColor: color }} aria-hidden="true" />}
          {label}
        </span>
        {hero && spark && <Spark values={spark.values} selected={spark.selected} label={spark.label} />}
      </span>
      <span
        className={`block tabular-nums ${long ? 'leading-[1.1]' : 'whitespace-nowrap leading-none'} ${
          hero
            ? `font-display text-cream ${long ? 'text-[1.75rem]' : 'text-[2.6rem]'} ${spark ? 'mt-0.5' : 'mt-1'}`
            : `mt-1 font-semibold text-forest-deep ${long ? 'text-lg' : 'text-2xl'}`
        }`}
      >
        {text ?? <AnimatedNumber value={value} format={format} />}
      </span>
      {context && <span className={`mt-1.5 text-xs ${hero ? 'text-sand-light/80' : 'text-charcoal-light'}`}>{context}</span>}
      {change && <Delta change={change} dark={hero} />}
      {typeof status === 'boolean' && <Status status={status} dark={hero} />}
    </Root>
  );
};

export default StatCard;
