import { LOCATIONS } from '../../../../data/demoDashboard';

/**
 * A compact location dropdown for a panel's corner. It sets the dashboard's
 * location filter, so the panel and everything else stay in step.
 */
const LocationSelect = ({ value, onChange, label = 'Location' }) => (
  <label className="inline-flex items-center">
    <span className="sr-only">{label}</span>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="cursor-pointer rounded-md border border-forest-deep/15 bg-white py-1 pl-2 pr-1 text-xs font-semibold text-charcoal transition-colors hover:border-forest-deep/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      <option value="all">All locations</option>
      {LOCATIONS.map((l) => (
        <option key={l.id} value={l.id}>
          {l.name}
        </option>
      ))}
    </select>
  </label>
);

export default LocationSelect;
