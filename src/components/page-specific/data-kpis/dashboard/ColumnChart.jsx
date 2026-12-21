import { useState } from 'react';
import { niceTicks, linear, useElementWidth, columnPath } from './scale';
import { useTweened } from './motion';
import { EventBands, EventMarkers } from './EventMarkers';

const MARGIN = { top: 12, right: 8, bottom: 26, left: 48 };
const EVENT_ROW = 26;
const GAP = 2;
const GRID = '#E9E1D4';
const SELECTED_BAND = '#F4EBDF';

const pctText = (now, before) => {
  if (!before) return '';
  const change = ((now - before) / before) * 100;
  return `${change > 0 ? '+' : change < 0 ? '−' : ''}${Math.abs(change).toFixed(0)}%`;
};

/**
 * Columns by month: grouped, or `stacked` into one column a month (bottom
 * series first) with the total on top. Each month is a hover target; clicking
 * one selects that month (and clicking it again clears the selection). Column
 * heights animate between states.
 *
 * - `overlay` ({ name, values, color, labels }) draws a dashed comparison line
 *   across the columns, e.g. last year or the month before; `labels` names
 *   each point (e.g. "May 2025"), and the tooltip gives the change against it.
 * - `events` are marked above the plot; clicking one calls `onEvent` with it
 *   (to open its note), and `activeEvent` marks the open one.
 */
const ColumnChart = ({
  labels,
  series,
  format,
  selected,
  onSelect,
  height = 230,
  stacked = false,
  overlay = null,
  events = [],
  onEvent,
  activeEvent = null,
  ariaLabel,
}) => {
  const [containerRef, width] = useElementWidth(560);
  const [hover, setHover] = useState(null);

  const n = labels.length;
  const eventRow = events.length ? EVENT_ROW : 0;
  const innerW = width - MARGIN.left - MARGIN.right;
  const innerH = height - MARGIN.top - MARGIN.bottom;
  const totals = labels.map((_, i) => series.reduce((t, s) => t + s.values[i], 0));
  const overlayValues = overlay ? overlay.values.map((v) => v ?? 0) : [];
  const ticks = niceTicks(0, Math.max(...(stacked ? totals : series.flatMap((s) => s.values)), ...overlayValues, 0));
  const tweened = useTweened([...series.flatMap((s) => s.values), ...overlayValues, ticks[ticks.length - 1]]);
  const top = tweened[tweened.length - 1];
  const y = linear([0, top], [innerH, 0]);
  const band = innerW / n;
  const columns = stacked ? 1 : series.length;
  const barW = stacked ? Math.max(4, Math.min(30, band * 0.62)) : Math.max(3, Math.min(20, (band * 0.72 - GAP * (columns - 1)) / columns));
  const groupW = barW * columns + GAP * (columns - 1);
  const labelEvery = band < 30 ? 2 : 1;
  const last = n - 1;
  const centre = (i) => band * i + band / 2;
  const valueAt = (si, i) => tweened[si * n + i];
  const overlayAt = (i) => tweened[series.length * n + i];

  const choose = (i) => onSelect(selected === i ? null : i);
  const tipLeft = hover !== null ? MARGIN.left + centre(hover) : 0;
  const flip = tipLeft > width * 0.6;
  const eventsAt = (i) => events.filter((e) => e.index === i || (e.end != null && i >= e.index && i <= e.end));

  const overlayPath = overlay
    ? overlay.values.map((v, i) => (v === null ? '' : `${i && overlay.values[i - 1] !== null ? 'L' : 'M'}${centre(i)},${y(overlayAt(i))}`)).join('')
    : '';

  return (
    <div ref={containerRef} className="relative select-none">
      <svg width={width} height={height + eventRow} role="group" aria-label={ariaLabel}>
        <g transform={`translate(${MARGIN.left},${MARGIN.top + eventRow})`}>
          {ticks.map((t) => {
            const ty = y(t);
            if (ty < -2 || ty > innerH + 2) return null;
            return (
              <g key={t} transform={`translate(0,${ty})`}>
                <line x2={innerW} stroke={GRID} strokeWidth="1" />
                <text x={-8} dy="0.32em" textAnchor="end" className="fill-charcoal-light text-[11px] tabular-nums">
                  {format(t, true)}
                </text>
              </g>
            );
          })}

          <EventBands events={events} xOf={centre} half={band / 2} width={innerW} height={innerH} active={activeEvent} />

          {labels.map((label, i) => {
            const x0 = band * i + (band - groupW) / 2;
            const dimmed = (selected !== null && selected !== i) || (hover !== null && hover !== i && selected === null);
            let base = innerH;
            return (
              <g
                key={label.key}
                role="button"
                tabIndex={0}
                aria-pressed={selected === i}
                aria-label={`${label.long}: ${series.map((s) => `${s.name} ${format(s.values[i])}`).join(', ')}${
                  overlay && overlay.values[i] !== null ? `; ${overlay.name} ${format(overlay.values[i])}` : ''
                }`}
                onClick={() => choose(i)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    choose(i);
                  }
                }}
                onPointerEnter={() => setHover(i)}
                onPointerLeave={() => setHover(null)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
                className="cursor-pointer focus:outline-none [&:focus-visible>rect:first-child]:stroke-accent [&:focus-visible>rect:first-child]:[stroke-width:2]"
              >
                <rect x={band * i + 1} width={band - 2} height={innerH} fill={selected === i ? SELECTED_BAND : 'transparent'} rx="2" />
                {series.map((s, si) => {
                  const h = Math.max(0, innerH - y(valueAt(si, i)));
                  if (stacked) {
                    const isTop = series.slice(si + 1).every((_, j) => valueAt(si + 1 + j, i) <= 0);
                    const yTop = base - h;
                    const d = isTop ? columnPath(x0, yTop, barW, h) : `M${x0},${base}V${yTop}H${x0 + barW}V${base}Z`;
                    base = yTop;
                    return (
                      <path
                        key={s.id}
                        d={d}
                        fill={s.color}
                        stroke="#fff"
                        strokeWidth={h > 2 ? 0.75 : 0}
                        opacity={dimmed ? 0.35 : 1}
                        className="transition-opacity duration-200"
                      />
                    );
                  }
                  return (
                    <path
                      key={s.id}
                      d={columnPath(x0 + si * (barW + GAP), innerH - h, barW, h)}
                      fill={s.color}
                      opacity={dimmed ? 0.35 : 1}
                      className="transition-opacity duration-200"
                    />
                  );
                })}
                {(last - i) % labelEvery === 0 && (
                  <text
                    x={centre(i)}
                    y={innerH + 18}
                    textAnchor="middle"
                    className={`text-[11px] ${selected === i ? 'fill-forest-deep font-semibold' : 'fill-charcoal-light'}`}
                  >
                    {label.short}
                  </text>
                )}
              </g>
            );
          })}

          {overlay && (
            <g className="pointer-events-none" aria-hidden="true">
              <path d={overlayPath} fill="none" stroke={overlay.color} strokeWidth="1.75" strokeDasharray="5 4" strokeLinejoin="round" />
              {overlay.values.map((v, i) =>
                v === null ? null : <circle key={i} cx={centre(i)} cy={y(overlayAt(i))} r={hover === i ? 4 : 2.5} fill="#fff" stroke={overlay.color} strokeWidth="1.5" />
              )}
            </g>
          )}
        </g>
      </svg>

      <EventMarkers
        events={events}
        xOf={centre}
        offsetX={MARGIN.left}
        top={MARGIN.top - 4}
        width={width}
        plotWidth={innerW}
        onOpen={onEvent}
        active={activeEvent}
      />

      {hover !== null && (
        <div
          className="pointer-events-none absolute z-10 min-w-[180px] rounded-md border border-forest-deep/10 bg-white px-3 py-2 text-sm shadow-sm"
          style={{ top: eventRow, ...(flip ? { right: width - tipLeft + band / 2 } : { left: tipLeft + band / 2 }) }}
        >
          <div className="mb-1 text-xs font-medium text-charcoal-light">{labels[hover].long}</div>
          {(stacked ? [...series].reverse() : series).map((s) => (
            <div key={s.id} className="flex items-center gap-2 py-0.5">
              <span className="h-2 w-2 rounded-sm" style={{ backgroundColor: s.color }} />
              <span className="font-semibold text-charcoal tabular-nums">{format(s.values[hover])}</span>
              <span className="text-xs text-charcoal-light">{s.name}</span>
            </div>
          ))}
          {stacked && series.length > 1 && (
            <div className="mt-0.5 flex items-center gap-2 border-t border-forest-deep/10 pt-1">
              <span className="w-2 flex-shrink-0" />
              <span className="font-semibold text-charcoal tabular-nums">{format(totals[hover])}</span>
              <span className="text-xs text-charcoal-light">Total</span>
            </div>
          )}
          {overlay && overlay.values[hover] !== null && (
            <>
              <div className="flex items-center gap-2 py-0.5">
                <span className="w-2 flex-shrink-0 border-t-2 border-dashed" style={{ borderColor: overlay.color }} />
                <span className="font-semibold text-charcoal tabular-nums">{format(overlay.values[hover])}</span>
                <span className="text-xs text-charcoal-light">{overlay.labels ? overlay.labels[hover] : overlay.name}</span>
              </div>
              {stacked && overlay.values[hover] > 0 && (
                <div className="text-xs text-charcoal-light">
                  Change: <span className="font-semibold text-charcoal tabular-nums">{pctText(totals[hover], overlay.values[hover])}</span>
                </div>
              )}
            </>
          )}
          {eventsAt(hover).map((e) => (
            <div key={e.id} className="mt-1 flex items-center gap-2 border-t border-forest-deep/10 pt-1 text-xs text-charcoal">
              <span className="h-2 w-2 flex-shrink-0 bg-accent" />
              {e.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ColumnChart;
