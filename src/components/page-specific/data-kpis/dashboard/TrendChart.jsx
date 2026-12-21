import { useId, useState } from 'react';
import { niceTicks, linear, useElementWidth } from './scale';
import { useTweened } from './motion';
import { EventBands, EventMarkers } from './EventMarkers';

const MARGIN = { top: 12, right: 16, bottom: 26, left: 48 };
const EVENT_ROW = 26;
const DOTTED = '0.1 5';
const GRID = '#E9E1D4';
const INK = '#27221F';
const SELECTED_BAND = '#F4EBDF';

const linePath = (vals, x, y) =>
  vals.map((v, i) => (v === null ? '' : `${i && vals[i - 1] !== null ? 'L' : 'M'}${x(i)},${y(v)}`)).join('');

// Stack series bottom first: each band keeps its lower and upper edge.
const stack = (series, length) =>
  series.reduce((acc, s) => {
    const lower = acc.length ? acc[acc.length - 1].top : Array.from({ length }, () => 0);
    const upper = s.values.map((v, i) => (v === null ? null : lower[i] + v));
    return [...acc, { ...s, lower, upper, top: upper.map((v, i) => v ?? lower[i]) }];
  }, []);

/**
 * Line chart with a snapping crosshair and one tooltip listing every series.
 * Values and the axis animate to each new state, so filters and month steps
 * read as movement rather than a redraw.
 *
 * - Series values may be null (the line breaks there); `dotted` marks a
 *   forecast, and `thin` with `dashed` a reference line such as a target
 *   pathway.
 * - `area` washes the last series (true) or every series ('all') down to the
 *   baseline; with 'all', a series with `area: false` stays a plain line.
 * - Series marked `stack` are drawn as stacked areas, bottom first, and the
 *   tooltip gives each one's share of the stack. `forecastAfter` (an index)
 *   lightens the areas after it and marks where the forecast starts.
 * - `fitted` fits the axis to the data instead of starting at zero.
 * - With `onSelect`, clicking (or Enter on) a point selects that index and
 *   `selected` keeps it marked; clicking it again clears it.
 * - `highlight` (a series id) fades the other series; with `zoom` the axis
 *   also fits that series, so small movements in it become visible.
 * - `events` ({ id, index, end, label, detail, when, series }) are marked
 *   above the plot; clicking one calls `onEvent` with it (to open its note),
 *   and `activeEvent` marks the open one.
 */
const TrendChart = ({
  labels,
  series,
  format,
  height = 220,
  area = false,
  fitted = false,
  selected = null,
  onSelect,
  highlight = null,
  zoom = false,
  forecastAfter = null,
  events = [],
  onEvent,
  activeEvent = null,
  ariaLabel,
}) => {
  const [containerRef, width] = useElementWidth(560);
  const [hover, setHover] = useState(null);
  const clipId = useId().replace(/:/g, '');

  const eventRow = events.length ? EVENT_ROW : 0;
  const top = MARGIN.top + eventRow;
  const innerW = width - MARGIN.left - MARGIN.right;
  const innerH = height - MARGIN.top - MARGIN.bottom;
  const last = labels.length - 1;
  const step = last ? innerW / last : 0;
  const x = (i) => i * step;

  // The target scale comes from the final values; the drawing animates to it.
  const lineDefs = series.filter((s) => !s.stack);
  const stackDefs = stack(
    series.filter((s) => s.stack),
    labels.length
  );
  const focus = zoom && highlight !== null ? lineDefs.find((s) => s.id === highlight) : null;
  const domainValues = (focus ? focus.values : [...lineDefs.flatMap((s) => s.values), ...stackDefs.flatMap((b) => b.upper)]).filter(
    (v) => v !== null
  );
  const lo = domainValues.length ? Math.min(...domainValues) : 0;
  const hi = domainValues.length ? Math.max(...domainValues, 0) : 1;
  const pad = (hi - lo) * 0.25 || hi * 0.1 || 1;
  const ticks = fitted || focus ? niceTicks(Math.max(0, lo - pad), hi + pad) : niceTicks(0, hi);

  const tweened = useTweened([...series.flatMap((s) => s.values), ticks[0], ticks[ticks.length - 1]]);
  const offsets = series.reduce((acc, s) => [...acc, acc[acc.length - 1] + s.values.length], [0]);
  const drawn = series.map((s, i) => ({ ...s, values: tweened.slice(offsets[i], offsets[i + 1]) }));
  const domainAt = offsets[offsets.length - 1];
  const y = linear([tweened[domainAt], tweened[domainAt + 1]], [innerH, 0]);
  const lines = drawn.filter((s) => !s.stack);
  const bands = stack(
    drawn.filter((s) => s.stack),
    labels.length
  );

  // Every label that fits: the longest label's width against the spacing of points
  // (a long last label is pulled in from the right edge, so it needs the extra room)
  const labelW = Math.max(...labels.map((l) => String(l.short).length)) * 6.3;
  const edge = Math.max(0, labelW / 2 - MARGIN.right);
  const labelEvery = Math.max(1, Math.ceil((labelW + 10 + edge) / Math.max(step, 1)));
  const labelX = (i) => Math.min(Math.max(x(i), labelW / 2 - MARGIN.left), innerW + MARGIN.right - labelW / 2);
  const bandPath = (b) => {
    const idx = b.upper.flatMap((v, i) => (v === null ? [] : [i]));
    const upper = idx.map((i, j) => `${j ? 'L' : 'M'}${x(i)},${y(b.upper[i])}`).join('');
    const lower = [...idx].reverse().map((i) => `L${x(i)},${y(b.lower[i])}`).join('');
    return `${upper}${lower}Z`;
  };
  const split = forecastAfter !== null && forecastAfter < last ? x(forecastAfter) : null;
  const faded = (s) => highlight !== null && s.id !== highlight;
  const washed = area === 'all' ? lines.filter((s) => s.area !== false) : area ? lines.slice(-1) : [];

  const indexFromPointer = (event) => {
    const rect = event.currentTarget.ownerSVGElement.getBoundingClientRect();
    const px = event.clientX - rect.left - MARGIN.left;
    return Math.max(0, Math.min(last, Math.round(step ? px / step : 0)));
  };

  const choose = (i) => onSelect && onSelect(selected === i ? null : i);

  const onKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      choose(hover ?? last);
      return;
    }
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    setHover((h) => Math.max(0, Math.min(last, (h ?? last) + delta)));
  };

  // The tooltip lists the final values, not the frames of an animation.
  const shown = hover;
  const tipX = shown !== null ? MARGIN.left + x(shown) : 0;
  const tipW = stackDefs.length ? 236 : 164;
  const flip = tipX > width * 0.6 || tipX + 12 + tipW > width;
  const tipOffset = Math.max(0, Math.min(width - tipW, flip ? width - tipX + 12 : tipX + 12));
  const markers = [...new Set([selected, hover].filter((i) => i !== null))];
  const stackTotal = stackDefs.length ? stackDefs[stackDefs.length - 1].top : [];
  const eventsAt = (i) => events.filter((e) => e.index === i || (e.end != null && i >= e.index && i <= e.end));

  return (
    <div ref={containerRef} className="relative select-none">
      <svg
        width={width}
        height={height + eventRow}
        role="img"
        aria-label={ariaLabel}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onFocus={() => setHover((h) => h ?? selected ?? last)}
        onBlur={() => setHover(null)}
        className="block rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <defs>
          <clipPath id={`${clipId}-plot`}>
            <rect x={-6} y={-6} width={innerW + 12} height={innerH + 12} />
          </clipPath>
          {split !== null && (
            <>
              <clipPath id={`${clipId}-actual`}>
                <rect x={-1} width={split + 1} height={innerH} />
              </clipPath>
              <clipPath id={`${clipId}-forecast`}>
                <rect x={split} width={innerW - split + 1} height={innerH} />
              </clipPath>
            </>
          )}
        </defs>
        <g transform={`translate(${MARGIN.left},${top})`}>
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

          {selected !== null && !bands.length && (
            <rect x={x(selected) - Math.max(8, step / 2)} width={Math.max(16, step)} height={innerH} fill={SELECTED_BAND} rx="2" />
          )}

          <EventBands events={events} xOf={x} half={step * 0.45} width={innerW} height={innerH} highlight={highlight} active={activeEvent} />

          {labels.map((label, i) =>
            (last - i) % labelEvery === 0 || i === selected ? (
              <text
                key={label.key}
                x={labelX(i)}
                y={innerH + 18}
                textAnchor="middle"
                className={`text-[11px] ${i === selected ? 'fill-forest-deep font-semibold' : 'fill-charcoal-light'}`}
              >
                {label.short}
              </text>
            ) : null
          )}

          <g clipPath={`url(#${clipId}-plot)`}>
            {washed
              .filter((s) => !s.values.includes(null))
              .map((s) => (
                <path
                  key={`area-${s.id}`}
                  d={`${linePath(s.values, x, y)}L${x(last)},${innerH}L0,${innerH}Z`}
                  fill={s.color}
                  opacity={faded(s) ? 0.03 : area === 'all' ? 0.16 : 0.1}
                  className="transition-opacity duration-300"
                />
              ))}

            {bands.map((b) => (
              <g key={`band-${b.id}`} opacity={faded(b) ? 0.15 : 1} className="transition-opacity duration-300">
                {split === null ? (
                  <path d={bandPath(b)} fill={b.color} fillOpacity="0.88" />
                ) : (
                  <>
                    <path d={bandPath(b)} fill={b.color} fillOpacity="0.88" clipPath={`url(#${clipId}-actual)`} />
                    <path d={bandPath(b)} fill={b.color} fillOpacity="0.45" clipPath={`url(#${clipId}-forecast)`} />
                  </>
                )}
                <path d={linePath(b.upper, x, y)} fill="none" stroke="#fff" strokeWidth="1.5" />
              </g>
            ))}

            {lines.map((s) => (
              <path
                key={s.id}
                d={linePath(s.values, x, y)}
                fill="none"
                stroke={s.color}
                strokeWidth={s.dotted ? 3 : s.thin ? 1.5 : 2}
                strokeDasharray={s.dotted ? DOTTED : s.dashed ? '5 4' : undefined}
                strokeLinejoin="round"
                strokeLinecap="round"
                opacity={faded(s) ? (focus ? 0.12 : 0.2) : 1}
                className="transition-opacity duration-300"
              />
            ))}
          </g>

          {split !== null && (
            <g>
              <line x1={split} x2={split} y2={innerH} stroke={INK} strokeOpacity="0.35" strokeDasharray="3 3" />
              <text x={split + 6} y={10} className="fill-charcoal-light text-[11px]">
                Forecast
              </text>
            </g>
          )}

          {markers.map((i) => (
            <g key={`marker-${i}`}>
              {i === hover && <line x1={x(i)} x2={x(i)} y2={innerH} stroke={INK} strokeOpacity="0.3" strokeWidth="1" />}
              {lines.map((s) =>
                s.values[i] === null || faded(s) ? null : (
                  <circle key={s.id} cx={x(i)} cy={y(s.values[i])} r="4.5" fill={s.color} stroke="#fff" strokeWidth="2" />
                )
              )}
            </g>
          ))}

          <rect
            x={-step / 2}
            width={innerW + step}
            height={innerH}
            fill="transparent"
            className={onSelect ? 'cursor-pointer' : ''}
            onPointerMove={(e) => setHover(indexFromPointer(e))}
            onPointerLeave={() => setHover(null)}
            onClick={(e) => choose(indexFromPointer(e))}
          />
        </g>
      </svg>

      <EventMarkers
        events={events}
        xOf={x}
        offsetX={MARGIN.left}
        top={MARGIN.top - 4}
        width={width}
        plotWidth={innerW}
        highlight={highlight}
        onOpen={onEvent}
        active={activeEvent}
      />

      {shown !== null && (
        <div
          className="pointer-events-none absolute z-10 rounded-md border border-forest-deep/10 bg-white px-3 py-2 text-sm shadow-sm"
          style={{ top: eventRow, minWidth: tipW - 20, ...(flip ? { right: tipOffset } : { left: tipOffset }) }}
        >
          <div className="mb-1 text-xs font-medium text-charcoal-light">{labels[shown].long}</div>
          {[...stackDefs].reverse().map((b) =>
            b.values[shown] === null ? null : (
              <div key={b.id} className={`flex items-center gap-2 py-0.5 ${faded(b) ? 'opacity-50' : ''}`}>
                <span className="h-0.5 w-3 flex-shrink-0 rounded-full" style={{ backgroundColor: b.color }} />
                <span className="font-semibold text-charcoal tabular-nums">{format(b.values[shown])}</span>
                <span className="text-xs text-charcoal-light">{b.name}</span>
                {stackDefs.length > 1 && (
                  <span className="ml-auto pl-2 text-xs text-charcoal-light tabular-nums">
                    {stackTotal[shown] ? Math.round((b.values[shown] / stackTotal[shown]) * 100) : 0}%
                  </span>
                )}
              </div>
            )
          )}
          {stackDefs.length > 1 && (
            <div className="mt-0.5 flex items-center gap-2 border-t border-forest-deep/10 pt-1">
              <span className="w-3 flex-shrink-0" />
              <span className="font-semibold text-charcoal tabular-nums">{format(stackTotal[shown])}</span>
              <span className="text-xs text-charcoal-light">Total</span>
            </div>
          )}
          {lineDefs.map((s) =>
            s.values[shown] === null ? null : (
              <div key={s.id} className={`flex items-center gap-2 py-0.5 ${faded(s) ? 'opacity-50' : ''}`}>
                <span
                  className={`w-3 flex-shrink-0 ${s.dotted ? 'border-t-2 border-dotted' : s.dashed ? 'border-t border-dashed' : 'h-0.5 rounded-full'}`}
                  style={s.dotted || s.dashed ? { borderColor: s.color } : { backgroundColor: s.color }}
                />
                <span className="font-semibold text-charcoal tabular-nums">{format(s.values[shown])}</span>
                <span className="text-xs text-charcoal-light">{s.name}</span>
              </div>
            )
          )}
          {eventsAt(shown).map((e) => (
            <div key={e.id} className="mt-1 flex items-center gap-2 border-t border-forest-deep/10 pt-1 text-xs text-charcoal">
              <span className="h-2 w-2 flex-shrink-0 bg-accent" />
              {e.label}
            </div>
          ))}
          {onSelect && (
            <div className="mt-1 border-t border-forest-deep/10 pt-1 text-[11px] text-charcoal-light">
              {selected === shown ? 'Click to clear' : 'Click to select'}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default TrendChart;
