import { useState } from 'react';
import { ChevronRight } from 'lucide-react';

/**
 * Statement summary with expandable groups (e.g. Profit & Loss, Balance Sheet),
 * all collapsed at first. Each group's header carries its bottom line; lines
 * marked `subtotal` are bold. A line with `onSelect` is clickable, and
 * `active` marks it as selected.
 */
const AccountSummary = ({ groups, format, onToggle }) => {
  const [open, setOpen] = useState([]);
  const toggle = (id) => {
    setOpen((prev) => (prev.includes(id) ? prev.filter((g) => g !== id) : [...prev, id]));
    if (onToggle) onToggle(id);
  };

  return (
    <table className="w-full text-sm tabular-nums">
      <thead>
        <tr className="border-b border-forest-deep/15 text-left text-xs text-charcoal-light">
          <th className="py-2 font-medium">Statement</th>
          <th className="py-2 text-right font-medium">Amount</th>
        </tr>
      </thead>
      {groups.map((g) => {
        const expanded = open.includes(g.id);
        return (
          <tbody key={g.id} className="border-b border-forest-deep/10 last:border-0">
            <tr>
              <td className="py-2">
                <button
                  type="button"
                  onClick={() => toggle(g.id)}
                  aria-expanded={expanded}
                  className="inline-flex items-center gap-1.5 rounded-sm text-left font-semibold text-forest-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <ChevronRight className={`h-4 w-4 flex-shrink-0 transition-transform ${expanded ? 'rotate-90' : ''}`} aria-hidden="true" />
                  {g.label}
                </button>
              </td>
              <td className="whitespace-nowrap py-2 text-right font-semibold text-forest-deep">{expanded ? '' : format(g.total)}</td>
            </tr>
            {expanded &&
              g.lines.map((line) => (
                <tr
                  key={line.label}
                  className={`${line.subtotal || line.active ? 'font-semibold text-charcoal' : 'text-charcoal-light'} ${line.active ? 'bg-sand-light' : ''}`}
                >
                  <td className={`py-1.5 pl-6 ${line.subtotal ? 'border-t border-forest-deep/10' : ''}`}>
                    {line.onSelect ? (
                      <button
                        type="button"
                        onClick={line.onSelect}
                        aria-pressed={Boolean(line.active)}
                        className="rounded-sm text-left underline decoration-forest-deep/20 underline-offset-2 hover:text-forest-deep hover:decoration-forest focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        {line.label}
                      </button>
                    ) : (
                      line.label
                    )}
                  </td>
                  <td className={`whitespace-nowrap py-1.5 pr-1 text-right ${line.subtotal ? 'border-t border-forest-deep/10' : ''}`}>{format(line.value)}</td>
                </tr>
              ))}
          </tbody>
        );
      })}
    </table>
  );
};

export default AccountSummary;
