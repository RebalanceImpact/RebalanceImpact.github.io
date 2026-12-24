import { Pause, Play } from 'lucide-react';
import { MONTH_LABELS, MONTH_NAMES } from '../../../../data/demoDashboard';

/**
 * Month timeline shared by both dashboards: the full year, or one month at a
 * time. Play steps through the months (every card and chart follows) and
 * stops after December; it never starts by itself. `marks` are the months
 * with an event on this tab, shown as small seal squares.
 */
const PlayBar = ({ year, month, onSelect, playing, onToggle, marks = [] }) => {
  const position = month === 'all' ? `Full year ${year}` : `${MONTH_LABELS[month]} ${year} · ${month + 1} of 12`;
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
      <button
        type="button"
        onClick={onToggle}
        className="inline-flex h-9 flex-shrink-0 items-center gap-1.5 rounded-md bg-forest-deep px-3.5 text-xs font-semibold text-cream transition-colors hover:bg-forest focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
      >
        {playing ? <Pause className="h-3.5 w-3.5" aria-hidden="true" /> : <Play className="h-3.5 w-3.5" aria-hidden="true" />}
        {playing ? 'Pause' : 'Play months'}
      </button>
      <span className="text-xs font-semibold tabular-nums text-forest-deep @2xl:order-last" aria-live={playing ? 'off' : 'polite'}>
        {position}
      </span>
      <div role="group" aria-label={`Months of ${year}`} className="order-last flex w-full items-stretch gap-1 @2xl:order-none @2xl:w-auto @2xl:flex-1">
        <button
          type="button"
          onClick={() => onSelect(null)}
          aria-pressed={month === 'all'}
          className={`flex h-10 flex-col items-center justify-end rounded-sm px-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
            month === 'all' ? 'text-forest-deep' : 'text-charcoal-light hover:text-forest-deep'
          }`}
        >
          <span className={`text-[11px] ${month === 'all' ? 'font-semibold' : ''}`}>Year</span>
          <span aria-hidden="true" className={`mt-1 h-1 w-full transition-colors duration-300 ${month === 'all' ? 'bg-forest-deep' : 'bg-forest-deep/10'}`} />
        </button>
        <div className="grid flex-1 grid-cols-12 gap-px">
          {MONTH_LABELS.map((m, i) => {
            const on = month === i;
            const played = month !== 'all' && i < month;
            const marked = marks.includes(i);
            return (
              <button
                key={m}
                type="button"
                onClick={() => onSelect(on ? null : i)}
                aria-pressed={on}
                aria-label={`${MONTH_NAMES[i]} ${year}${marked ? ', marked event' : ''}`}
                className="group relative flex h-10 min-w-0 flex-col items-center justify-end rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {marked && <span aria-hidden="true" className="absolute top-0.5 h-1.5 w-1.5 bg-accent" />}
                <span aria-hidden="true" className={`text-[11px] ${on ? 'font-semibold text-forest-deep' : 'text-charcoal-light group-hover:text-forest-deep'}`}>
                  <span className="@lg:hidden">{m[0]}</span>
                  <span className="hidden @lg:inline">{m}</span>
                </span>
                <span
                  aria-hidden="true"
                  className={`mt-1 h-1 w-full transition-colors duration-300 ${
                    on ? 'bg-accent' : played ? 'bg-forest-deep' : month === 'all' ? 'bg-byakuroku' : 'bg-forest-deep/10 group-hover:bg-forest-deep/25'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default PlayBar;
