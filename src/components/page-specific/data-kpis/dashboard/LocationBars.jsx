import { useState } from 'react';

/**
 * Stacked horizontal bar per location. With `onSelect`, clicking a location
 * filters the whole dashboard to it; clicking it again clears the filter.
 * `highlight` (a segment name) fades the other segments. Bars glide to each
 * new length (CSS transitions, so reduced motion makes them instant).
 */
const LocationBars = ({ rows, format, selected = 'all', onSelect, highlight = null }) => {
  const [hover, setHover] = useState(null);
  const totals = rows.map((r) => r.segments.reduce((t, s) => t + s.value, 0));
  const max = Math.max(...totals) || 1;
  const Row = onSelect ? 'button' : 'div';

  return (
    <ul className="space-y-4">
      {rows.map((row, i) => {
        const dimmed = selected !== 'all' && selected !== row.id;
        return (
          <li key={row.id} className="relative">
            <Row
              type={onSelect ? 'button' : undefined}
              tabIndex={onSelect ? undefined : 0}
              onClick={onSelect ? () => onSelect(selected === row.id ? 'all' : row.id) : undefined}
              onPointerEnter={() => setHover(i)}
              onPointerLeave={() => setHover(null)}
              onFocus={() => setHover(i)}
              onBlur={() => setHover(null)}
              aria-pressed={onSelect ? selected === row.id : undefined}
              className={`-m-1 block w-full rounded-sm p-1 text-left transition-opacity duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                dimmed ? 'opacity-40 hover:opacity-70' : ''
              } ${onSelect ? 'hover:bg-cream' : ''}`}
            >
              <span className="mb-1.5 flex items-center justify-between gap-2 text-sm">
                <span className={`font-medium ${selected === row.id ? 'text-forest-deep' : 'text-charcoal'}`}>{row.name}</span>
                <span className="font-semibold text-charcoal tabular-nums">{format(totals[i])}</span>
              </span>
              <span className="block h-3.5">
                <span className="flex h-3.5 gap-0.5 transition-[width] duration-500 ease-ink" style={{ width: `${(totals[i] / max) * 100}%` }}>
                  {row.segments.map((s, si) => (
                    <span
                      key={s.name}
                      className={`h-3.5 transition-[width,opacity] duration-500 ease-ink ${si === row.segments.length - 1 ? 'rounded-r-[3px]' : ''}`}
                      style={{
                        width: `${(s.value / (totals[i] || 1)) * 100}%`,
                        backgroundColor: s.color,
                        opacity: highlight && highlight !== s.name ? 0.2 : 1,
                      }}
                    />
                  ))}
                </span>
              </span>
            </Row>
            {hover === i && (
              <div className="pointer-events-none absolute left-0 top-full z-10 mt-1 min-w-[180px] rounded-md border border-forest-deep/10 bg-white px-3 py-2 text-sm shadow-sm">
                {row.segments.map((s) => (
                  <div key={s.name} className="flex items-center gap-2 py-0.5">
                    <span className="h-2 w-2 rounded-[2px]" style={{ backgroundColor: s.color }} />
                    <span className="font-semibold text-charcoal tabular-nums">{format(s.value)}</span>
                    <span className="text-xs text-charcoal-light">{s.name}</span>
                    <span className="ml-auto pl-2 text-xs text-charcoal-light tabular-nums">
                      {totals[i] ? Math.round((s.value / totals[i]) * 100) : 0}%
                    </span>
                  </div>
                ))}
                {onSelect && (
                  <div className="mt-1 border-t border-forest-deep/10 pt-1 text-[11px] text-charcoal-light">
                    {selected === row.id ? 'Click to show all' : `Click to filter to ${row.name}`}
                  </div>
                )}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
};

export default LocationBars;
