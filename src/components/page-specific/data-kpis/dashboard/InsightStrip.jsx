import { ArrowRight } from 'lucide-react';

const TONES = { good: 'text-forest', bad: 'text-accent' };

/**
 * Three findings for the current selection, the first given the most room.
 * Each is a toggle: clicking applies the interaction that shows the evidence
 * (a filter, a highlighted series, a month) and clicking again undoes it.
 * A polite live region reads the findings out when they change, except
 * while the months are playing (`quiet`).
 */
const InsightStrip = ({ insights, onApply, quiet = false }) => (
  <section aria-label="Insights for this selection" className="@container">
    <ul className="grid border-y border-forest-deep/15 @2xl:grid-cols-[1.4fr_1fr_1fr]">
      {insights.map((ins, i) => (
        <li key={ins.id} className={`flex min-w-0 ${i ? 'border-t border-forest-deep/10 @2xl:border-l @2xl:border-t-0' : ''}`}>
          <button
            type="button"
            onClick={() => onApply(ins.action)}
            aria-pressed={ins.active}
            className={`group relative flex w-full flex-col items-start gap-2 px-1 py-4 text-left transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent @2xl:px-5 ${
              ins.active ? 'bg-white' : 'hover:bg-white/70'
            } ${i === 0 ? '@2xl:pl-1' : ''}`}
          >
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 top-0 h-0.5 origin-left bg-accent transition-transform duration-500 ease-ink ${ins.active ? 'scale-x-100' : 'scale-x-0'}`}
            />
            <span key={`${ins.figure}|${ins.text}`} className="flex animate-fade-in flex-col gap-1.5">
              <span className="flex items-center gap-2">
                {i === 0 && <span aria-hidden="true" className="h-2 w-2 flex-shrink-0 bg-accent" />}
                <span className={`font-display leading-none ${i === 0 ? 'text-[2.1rem]' : 'text-[1.6rem]'} ${TONES[ins.tone] || 'text-forest-deep'}`}>
                  {ins.figure}
                </span>
              </span>
              <span className={`leading-snug text-charcoal ${i === 0 ? 'text-[15px]' : 'text-sm'}`}>{ins.text}</span>
            </span>
            <span aria-hidden="true" className="mt-auto pt-1 text-xs font-semibold text-accent">
              {ins.active ? ins.undoLabel : ins.actionLabel}
              <ArrowRight className="ml-1 inline-block h-3.5 w-3.5 align-[-3px] transition-transform duration-300 group-hover:translate-x-1" />
            </span>
            <span className="sr-only">{ins.actionLabel}</span>
          </button>
        </li>
      ))}
    </ul>
    <p className="sr-only" aria-live="polite">
      {quiet ? '' : insights.map((ins) => `${ins.figure}. ${ins.text}`).join(' ')}
    </p>
  </section>
);

export default InsightStrip;
