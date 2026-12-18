import { useState } from 'react';

const CHAR = 6.3; // average width of an 11px label character
const TIP_W = 228;
const SPAN_FILL = '#F5E3D3';
const LINE = '#656255';

// Place each event's label beside its marker where it fits: to the right, else
// to the left, else the marker shows alone (its tooltip still names it).
const layout = (events, xOf, plotWidth, offsetX) => {
  const items = events.map((e) => ({ ...e, x: xOf(e.index) })).sort((a, b) => a.x - b.x);
  let used = -Infinity;
  return items.map((e, i) => {
    const w = e.label.length * CHAR + 16;
    const next = items[i + 1];
    const room = Math.min(plotWidth + 12, next ? next.x - 9 : Infinity);
    let side = null;
    if (e.x - 5 > used && e.x - 5 + w <= room) side = 'right';
    else if (e.x + 5 - w > used + 4 && e.x + 5 - w >= -offsetX) side = 'left';
    used = side === 'right' ? e.x - 5 + w : e.x + 6;
    return { ...e, side };
  });
};

const dimmed = (e, highlight) => Boolean(highlight && e.series && !e.series.includes(highlight));

/**
 * Event shading inside a chart's plot: a pale band for a span of months, a
 * dotted hairline for a single month. Coordinates are the plot's own.
 */
export const EventBands = ({ events, xOf, half, width, height, highlight = null }) => (
  <g aria-hidden="true">
    {events.map((e) => {
      const dim = dimmed(e, highlight);
      if (e.end != null) {
        const x1 = Math.max(0, xOf(e.index) - half);
        const x2 = Math.min(width, xOf(e.end) + half);
        return <rect key={e.id} x={x1} width={Math.max(0, x2 - x1)} height={height} fill={SPAN_FILL} opacity={dim ? 0.3 : 0.7} className="transition-opacity" />;
      }
      const x = xOf(e.index);
      return (
        <line key={e.id} x1={x} x2={x} y2={height} stroke={LINE} strokeOpacity={dim ? 0.15 : 0.5} strokeDasharray="2 3" className="transition-opacity" />
      );
    })}
  </g>
);

/**
 * Event markers in a row above a chart: a small kaba-red square, the site's
 * seal mark, with a short label where there is room. Hover or focus shows the
 * full note; with `onSelect`, clicking selects that month.
 */
export const EventMarkers = ({ events, xOf, offsetX, top, width, plotWidth, highlight = null, onSelect, selectHint }) => {
  const [open, setOpen] = useState(null);
  if (!events.length) return null;
  const placed = layout(events, xOf, plotWidth, offsetX);
  const shown = placed.find((e) => e.id === open);
  const close = (id) => setOpen((o) => (o === id ? null : o));

  return (
    <>
      {placed.map((e) => {
        const x = offsetX + e.x;
        const style = e.side === 'left' ? { right: width - x - 5, top } : { left: x - 5, top };
        return (
          <button
            key={e.id}
            type="button"
            style={style}
            onClick={onSelect ? () => onSelect(e.index) : undefined}
            onPointerEnter={() => setOpen(e.id)}
            onPointerLeave={() => close(e.id)}
            onFocus={() => setOpen(e.id)}
            onBlur={() => close(e.id)}
            aria-label={`${e.label}, ${e.when}. ${e.detail}`}
            className={`absolute z-[5] flex h-5 items-center gap-1.5 rounded-sm px-0.5 text-[11px] font-medium leading-none text-charcoal transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
              e.side === 'left' ? 'flex-row-reverse' : ''
            } ${dimmed(e, highlight) ? 'opacity-40' : ''} ${onSelect ? 'cursor-pointer hover:text-forest-deep' : 'cursor-default'}`}
          >
            <span className="h-2 w-2 flex-shrink-0 bg-accent" aria-hidden="true" />
            {e.side && (
              <span className="whitespace-nowrap" aria-hidden="true">
                {e.label}
              </span>
            )}
          </button>
        );
      })}
      {shown && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-20 rounded-md border border-forest-deep/10 bg-white px-3 py-2 text-xs shadow-sm"
          style={{ top: top + 24, width: TIP_W, left: Math.max(0, Math.min(width - TIP_W, offsetX + shown.x - TIP_W / 2)) }}
        >
          <div className="flex items-center gap-1.5 font-semibold text-charcoal">
            <span className="h-2 w-2 flex-shrink-0 bg-accent" />
            {shown.label}
          </div>
          <div className="mt-0.5 text-charcoal-light">{shown.when}</div>
          <p className="mt-1 leading-snug text-charcoal">{shown.detail}</p>
          {onSelect && selectHint && <p className="mt-1.5 border-t border-forest-deep/10 pt-1.5 text-[11px] text-charcoal-light">{selectHint(shown)}</p>}
        </div>
      )}
    </>
  );
};
