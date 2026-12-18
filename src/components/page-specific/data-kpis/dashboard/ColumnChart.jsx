import { useState } from 'react';
import { niceTicks, linear, useElementWidth, columnPath } from './scale';
import { useTweened } from './motion';
import { EventBands, EventMarkers } from './EventMarkers';

const MARGIN = { top: 12, right: 8, bottom: 26, left: 48 };
const EVENT_ROW = 26;
const GAP = 2;
const GRID = '#E9E1D4';
const SELECTED_BAND = '#F4EBDF';

/**
 * Grouped columns by month. Each group is a hover target; clicking one
 * selects that month (and clicking it again clears the selection). Column
 * heights animate between states, and `events` are marked above the plot.
 */
const ColumnChart = ({ labels, series, format, selected, onSelect, height = 230, events = [], ariaLabel }) => {
  const [containerRef, width] = useElementWidth(560);
  const [hover, setHover] = useState(null);

  const eventRow = events.length ? EVENT_ROW : 0;
  const innerW = width - MARGIN.left - MARGIN.right;
  const innerH = height - MARGIN.top - MARGIN.bottom;
  const ticks = niceTicks(0, Math.max(...series.flatMap((s) => s.values), 0));
  const tweened = useTweened([...series.flatMap((s) => s.values), ticks[ticks.length - 1]]);
  const top = tweened[tweened.length - 1];
  const y = linear([0, top], [innerH, 0]);
  const band = innerW / labels.length;
  const barW = Math.max(3, Math.min(20, (band * 0.72 - GAP * (series.length - 1)) / series.length));
  const groupW = barW * series.length + GAP * (series.length - 1);
  const labelEvery = band < 30 ? 2 : 1;
  const last = labels.length - 1;
  const centre = (i) => band * i + band / 2;

  const choose = (i) => onSelect(selected === i ? null : i);
  const tipLeft = hover !== null ? MARGIN.left + centre(hover) : 0;
  const flip = tipLeft > width * 0.6;
  const eventsAt = (i) => events.filter((e) => e.index === i || (e.end != null && i >= e.index && i <= e.end));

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

          <EventBands events={events} xOf={centre} half={band / 2} width={innerW} height={innerH} />

          {labels.map((label, i) => {
            const x0 = band * i + (band - groupW) / 2;
            const dimmed = (selected !== null && selected !== i) || (hover !== null && hover !== i && selected === null);
            return (
              <g
                key={label.key}
                role="button"
                tabIndex={0}
                aria-pressed={selected === i}
                aria-label={`${label.long}: ${series.map((s) => `${s.name} ${format(s.values[i])}`).join(', ')}`}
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
                  const v = tweened[si * labels.length + i];
                  const h = Math.max(0, innerH - y(v));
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
        </g>
      </svg>

      <EventMarkers
        events={events}
        xOf={centre}
        offsetX={MARGIN.left}
        top={MARGIN.top - 4}
        width={width}
        plotWidth={innerW}
        onSelect={onSelect}
        selectHint={(e) => `Click to see ${labels[e.index].long}`}
      />

      {hover !== null && (
        <div
          className="pointer-events-none absolute z-10 min-w-[168px] rounded-md border border-forest-deep/10 bg-white px-3 py-2 text-sm shadow-sm"
          style={{ top: eventRow, ...(flip ? { right: width - tipLeft + band / 2 } : { left: tipLeft + band / 2 }) }}
        >
          <div className="mb-1 text-xs font-medium text-charcoal-light">{labels[hover].long}</div>
          {series.map((s) => (
            <div key={s.id} className="flex items-center gap-2 py-0.5">
              <span className="h-2 w-2 rounded-sm" style={{ backgroundColor: s.color }} />
              <span className="font-semibold text-charcoal tabular-nums">{format(s.values[hover])}</span>
              <span className="text-xs text-charcoal-light">{s.name}</span>
            </div>
          ))}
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
