import { Play, X } from 'lucide-react';
import { MONTH_NAMES } from '../../../../data/demoDashboard';

/**
 * The note for an event marker, opened under the chart it was clicked on:
 * what happened, when, and what it did to the numbers. Markers are notes on
 * the timeline, not filters, so the note says so and offers two plain
 * actions: play the event's months, or show its first month across the
 * dashboard.
 */
const EventNote = ({ event, onClose, onPlay, onShow, playing = false }) => {
  const first = MONTH_NAMES[event.index];
  const range = event.end != null ? `${first} to ${MONTH_NAMES[event.end]}` : `from ${first}`;
  return (
    <div
      role="region"
      aria-label={`${event.label}, ${event.when}`}
      className="mt-3 animate-fade-in rounded-md border border-forest-deep/10 bg-cream px-3.5 py-3 text-sm"
    >
      <div className="flex items-start gap-3">
        <span className="mt-[0.4rem] h-2 w-2 flex-shrink-0 bg-accent" aria-hidden="true" />
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-charcoal">
            {event.label}
            <span className="font-normal text-charcoal-light"> · {event.when}</span>
          </p>
          <p className="mt-1 leading-snug text-charcoal">{event.detail}</p>
          {event.impact && (
            <p className="mt-1 leading-snug text-charcoal">
              <span className="font-semibold">What it did: </span>
              {event.impact}
            </p>
          )}
          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onPlay}
              disabled={playing}
              className="inline-flex items-center gap-1.5 rounded-md bg-forest-deep px-2.5 py-1 text-xs font-semibold text-cream transition-colors hover:bg-forest disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Play className="h-3 w-3" aria-hidden="true" />
              {playing ? 'Playing…' : `Play ${range}`}
            </button>
            <button
              type="button"
              onClick={onShow}
              className="rounded-md bg-white px-2.5 py-1 text-xs font-semibold text-forest-deep ring-1 ring-forest-deep/15 transition-colors hover:bg-sand-light focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Show {first} across the dashboard
            </button>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close this note"
          className="-m-1 rounded-sm p-1 text-charcoal-light transition-colors hover:text-forest-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};

export default EventNote;
