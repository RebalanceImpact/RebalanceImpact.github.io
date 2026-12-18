import { useState } from 'react';
import { useTweened } from './motion';

const SIZE = 148;
const R = 70;
const STROKE = 20;
const GAP = 2; // surface gap between segments, in px along the ring

const arc = (start, end) => {
  const r = R - STROKE / 2;
  const c = SIZE / 2;
  const point = (a) => [c + r * Math.sin(a), c - r * Math.cos(a)];
  const [x1, y1] = point(start);
  const [x2, y2] = point(end);
  return `M${x1},${y1}A${r},${r} 0 ${end - start > Math.PI ? 1 : 0} 1 ${x2},${y2}`;
};

/**
 * Part-to-whole ring with a legend that carries name and share. Segments
 * sweep to each new state. Hovering a segment shows it in the centre; with
 * `onSelect`, clicking a segment or its legend row selects it (`selected` is
 * its name) and clicking again clears it.
 */
const Donut = ({ segments, format, totalLabel, selected = null, onSelect }) => {
  const [hover, setHover] = useState(null);
  const values = useTweened(segments.map((s) => s.value));
  const total = segments.reduce((t, s) => t + s.value, 0) || 1;
  const shownTotal = values.reduce((t, v) => t + v, 0) || 1;
  const gapAngle = GAP / (R - STROKE / 2);
  const focus = hover ?? selected;

  const starts = values.reduce((acc, v) => [...acc, acc[acc.length - 1] + (v / shownTotal) * Math.PI * 2], [0]);
  const arcs = segments.map((s, i) => {
    const from = starts[i];
    const sweep = starts[i + 1] - from;
    const inset = sweep > gapAngle ? gapAngle / 2 : 0;
    const d = arc(from + inset, Math.max(from + inset, from + sweep - inset - 0.0001));
    return { ...s, d, empty: sweep <= 0.0001 };
  });

  const shownIndex = segments.findIndex((s) => s.name === focus);
  const choose = (name) => onSelect && onSelect(selected === name ? null : name);
  const Row = onSelect ? 'button' : 'div';

  return (
    <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-4">
      <div className="relative flex-shrink-0">
        <svg width={SIZE} height={SIZE} role="img" aria-label={segments.map((s) => `${s.name} ${format(s.value)}`).join(', ')}>
          <circle cx={SIZE / 2} cy={SIZE / 2} r={R - STROKE / 2} fill="none" stroke="#F4EBDF" strokeWidth={STROKE} />
          {arcs.map((a) =>
            a.empty ? null : (
              <path
                key={a.name}
                d={a.d}
                fill="none"
                stroke={a.color}
                strokeWidth={focus === a.name ? STROKE + 4 : STROKE}
                opacity={focus === null || focus === a.name ? 1 : 0.3}
                onPointerEnter={() => setHover(a.name)}
                onPointerLeave={() => setHover(null)}
                onClick={() => choose(a.name)}
                className={`transition-[opacity,stroke-width] duration-200 ${onSelect ? 'cursor-pointer' : ''}`}
              />
            )
          )}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <span className="text-lg font-semibold leading-tight text-forest-deep">
            {format(shownIndex >= 0 ? values[shownIndex] : shownTotal)}
          </span>
          <span className="text-[11px] leading-tight text-charcoal-light">{shownIndex >= 0 ? segments[shownIndex].name : totalLabel}</span>
        </div>
      </div>
      <ul className="min-w-[160px] flex-1 space-y-0.5 text-sm">
        {segments.map((s) => (
          <li key={s.name}>
            <Row
              type={onSelect ? 'button' : undefined}
              onClick={onSelect ? () => choose(s.name) : undefined}
              onPointerEnter={() => setHover(s.name)}
              onPointerLeave={() => setHover(null)}
              aria-pressed={onSelect ? selected === s.name : undefined}
              className={`flex w-full items-center justify-between gap-3 rounded-sm px-1.5 py-1 text-left transition-colors ${
                onSelect ? 'hover:bg-sand-light focus:outline-none focus-visible:ring-2 focus-visible:ring-accent' : ''
              } ${selected === s.name ? 'bg-sand-light' : ''} ${selected && selected !== s.name ? 'opacity-50' : ''}`}
            >
              <span className="flex items-center gap-2 text-charcoal">
                <span className="h-2.5 w-2.5 flex-shrink-0 rounded-[2px]" style={{ backgroundColor: s.color }} />
                {s.name}
              </span>
              <span className="text-charcoal-light tabular-nums">{((s.value / total) * 100).toFixed(1)}%</span>
            </Row>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Donut;
