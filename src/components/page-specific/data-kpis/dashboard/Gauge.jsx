import { useTweened } from './motion';

const W = 240;
const H = 150;
const CX = W / 2;
const CY = 128;
const R = 92;
const STROKE = 18;
const GOOD = '#1B3F2B';
const BAD = '#EC8254';

const point = (fraction, radius) => {
  const a = Math.PI * (1 - fraction);
  return [CX + radius * Math.cos(a), CY - radius * Math.sin(a)];
};

const arc = (from, to) => {
  const [x1, y1] = point(from, R);
  const [x2, y2] = point(to, R);
  return `M${x1},${y1}A${R},${R} 0 0 1 ${x2},${y2}`;
};

/**
 * Half-ring gauge: the fill is the value, the ink tick the target (or budget).
 * The fill is pine when the value is at or under target, washed persimmon
 * when over, and sweeps to each new value.
 */
const Gauge = ({ value, target, max, format, caption, targetLabel = 'Target' }) => {
  const [shownValue, shownMax] = useTweened([value, max]);
  const clamp = (v) => Math.max(0, Math.min(1, v / (shownMax || 1)));
  const fill = clamp(shownValue);
  const mark = clamp(target);
  const good = value <= target;
  const [tx1, ty1] = point(mark, R - STROKE / 2 - 4);
  const [tx2, ty2] = point(mark, R + STROKE / 2 + 4);
  const [lx, ly] = point(mark, R + STROKE / 2 + 11);

  return (
    <div className="flex flex-col items-center">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        width={W}
        height={H}
        className="h-auto max-w-full"
        overflow="visible"
        role="img"
        aria-label={`${caption}: ${format(value)} against ${targetLabel.toLowerCase()} of ${format(target)}, ${good ? 'on track' : 'off track'}`}
      >
        <path d={arc(0, 1)} fill="none" stroke="#F4EBDF" strokeWidth={STROKE} />
        {fill > 0.001 && <path d={arc(0, fill)} fill="none" stroke={good ? GOOD : BAD} strokeWidth={STROKE} className="transition-[stroke] duration-300" />}
        <line x1={tx1} y1={ty1} x2={tx2} y2={ty2} stroke="#27221F" strokeWidth="2.5" strokeLinecap="round" />
        <text x={lx} y={ly} textAnchor={mark > 0.6 ? 'start' : mark < 0.4 ? 'end' : 'middle'} className="fill-charcoal text-[11px] font-semibold">
          {format(target)}
        </text>
        <text x={CX} y={CY - 10} textAnchor="middle" className="fill-forest-deep font-display text-[28px]">
          {format(shownValue)}
        </text>
        <text x={CX} y={CY + 8} textAnchor="middle" className={`text-[11px] font-semibold ${good ? 'fill-forest' : 'fill-accent'}`}>
          {good ? 'On track' : 'Off track'}
        </text>
        <text x={CX - R} y={CY + 18} textAnchor="middle" className="fill-charcoal-light text-[11px]">
          0
        </text>
        <text x={CX + R} y={CY + 18} textAnchor="middle" className="fill-charcoal-light text-[11px]">
          {format(max)}
        </text>
      </svg>
      <p className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-charcoal-light">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-[2px]" style={{ backgroundColor: good ? GOOD : BAD }} />
          {caption}
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-0.5 rounded bg-charcoal" />
          {targetLabel}
        </span>
      </p>
    </div>
  );
};

export default Gauge;
