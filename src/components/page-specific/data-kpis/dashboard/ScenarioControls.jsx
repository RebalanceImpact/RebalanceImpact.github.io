import { useId } from 'react';
import { SCENARIO_LIMITS, TARGET_YEAR, fmt } from '../../../../data/demoDashboard';
import { AnimatedNumber } from './motion';

const Slider = ({ label, value, limits, display, unit, onChange, result }) => {
  const id = useId();
  return (
    <div className="min-w-0">
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-xs font-semibold text-charcoal">
          {label}
        </label>
        <span className="whitespace-nowrap">
          <output htmlFor={id} className="font-display text-2xl leading-none text-forest-deep tabular-nums">
            {display(value)}
          </output>
          {unit && <span className="ml-1 text-xs text-charcoal-light">{unit}</span>}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={limits.min}
        max={limits.max}
        step={limits.step}
        value={value}
        onChange={(e) => onChange(Number(Number(e.target.value).toFixed(2)))}
        aria-valuetext={display(value)}
        className="mt-2 w-full cursor-pointer accent-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      />
      <div className="flex justify-between text-[11px] tabular-nums text-charcoal-light">
        <span>{display(limits.min)}</span>
        <span>{display(limits.max)}</span>
      </div>
      {result && <p className="mt-2 border-t border-forest-deep/10 pt-2 text-xs text-charcoal">{result}</p>}
    </div>
  );
};

/**
 * Scenario inputs for the climate cost outlook: the carbon price reached by
 * 2030 and the yearly rise in electricity tariffs. Costs, exposure and the
 * risk table update as either moves. Neither value is a statutory rate.
 */
const ScenarioControls = ({ scenario, onChange, carbonTax2030, electricity2030 }) => (
  <section aria-label="Scenario inputs" className="rounded-md border border-forest-deep/10 bg-white p-4 md:p-5">
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
      <h3 className="font-sans text-sm font-bold text-forest-deep md:text-base">Scenario to {TARGET_YEAR}</h3>
      <p className="text-xs text-charcoal-light">For testing exposure. Neither value is a statutory or published rate.</p>
    </div>
    <div className="mt-4 grid gap-6 @2xl:grid-cols-2 @2xl:gap-10">
      <Slider
        label={`Carbon price in ${TARGET_YEAR} (scenario)`}
        value={scenario.carbonPrice}
        limits={SCENARIO_LIMITS.carbonPrice}
        display={(v) => `R${fmt.count(v)}`}
        unit="per tCO₂e"
        onChange={(v) => onChange({ ...scenario, carbonPrice: v }, 'carbonPrice')}
        result={
          <>
            Carbon tax in {TARGET_YEAR}:{' '}
            <strong className="font-semibold tabular-nums">
              <AnimatedNumber value={carbonTax2030} format={(v) => fmt.rand(v)} />
            </strong>{' '}
            a year.
          </>
        }
      />
      <Slider
        label="Electricity tariff rise a year (scenario)"
        value={scenario.tariffGrowth}
        limits={SCENARIO_LIMITS.tariffGrowth}
        display={(v) => `${Math.round(v * 100)}%`}
        onChange={(v) => onChange({ ...scenario, tariffGrowth: v }, 'tariff')}
        result={
          <>
            Grid electricity in {TARGET_YEAR}:{' '}
            <strong className="font-semibold tabular-nums">
              <AnimatedNumber value={electricity2030} format={(v) => fmt.rand(v)} />
            </strong>{' '}
            a year.
          </>
        }
      />
    </div>
  </section>
);

export default ScenarioControls;
