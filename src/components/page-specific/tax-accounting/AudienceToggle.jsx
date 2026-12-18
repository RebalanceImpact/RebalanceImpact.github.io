import { Check } from 'lucide-react';
import { audiences, audienceOrder } from '../../../data/taxAccounting';

/**
 * The Services page toggle: two cards, for businesses or for freelancers and individuals.
 * Each controls the panel with the id "for-<audience>".
 */
const AudienceToggle = ({ value, onChange }) => (
  <div
    role="group"
    aria-label="Show services for"
    className="grid sm:grid-cols-2 gap-4 md:gap-6 max-w-4xl mx-auto"
  >
    {audienceOrder.map((id) => {
      const audience = audiences[id];
      const isActive = id === value;
      return (
        <button
          key={id}
          type="button"
          aria-pressed={isActive}
          aria-controls={`for-${id}`}
          onClick={() => onChange(id)}
          className={`text-left rounded-md p-6 md:p-7 border transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-sand-light ${
            isActive
              ? 'bg-forest-deep border-forest-deep shadow-xl'
              : 'bg-white border-forest-deep/15 hover:border-accent hover:shadow-lg'
          }`}
        >
          <span className="flex items-start gap-4">
            <span
              className={`w-12 h-12 rounded-sm flex items-center justify-center flex-shrink-0 ${
                isActive ? 'bg-white/10' : 'bg-sand-light'
              }`}
            >
              <audience.icon
                className={`w-6 h-6 ${isActive ? 'text-sandstone' : 'text-forest-deep'}`}
                aria-hidden="true"
              />
            </span>
            <span className="flex-1 min-w-0">
              <span className={`block font-display text-xl md:text-2xl ${isActive ? 'text-white' : 'text-forest-deep'}`}>
                {audience.label}
              </span>
              <span className={`block mt-2 text-sm leading-relaxed ${isActive ? 'text-sand-light/85' : 'text-charcoal-light'}`}>
                {audience.description}
              </span>
            </span>
            <span
              aria-hidden="true"
              className={`mt-1 w-6 h-6 rounded-sm border flex items-center justify-center flex-shrink-0 ${
                isActive ? 'border-accent-soft bg-accent' : 'border-forest-deep/25'
              }`}
            >
              {isActive && <Check className="w-4 h-4 text-white" />}
            </span>
          </span>
        </button>
      );
    })}
  </div>
);

export default AudienceToggle;
