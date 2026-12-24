import { TARGET_YEAR, PLAN_GOALS, fmt } from '../../../../data/demoDashboard';
import { Segmented } from './ui';
import { INITIATIVE_BRIEF } from './series';

const COUNT_WORDS = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven'];

const MINUS = '−';
const tonnes = (v) => fmt.count(v);

const ScopeCell = ({ v }) => {
  if (Math.abs(v) < 0.5) return <td className="px-2 py-2.5 text-right text-charcoal-light/60">–</td>;
  return (
    <td className={`px-2 py-2.5 text-right font-semibold ${v < 0 ? 'text-forest' : 'text-accent'}`}>
      {v > 0 ? '+' : MINUS}
      {tonnes(Math.abs(v))}
    </td>
  );
};

const perTonneText = (i) => {
  if (!i.applies) return <span className="text-charcoal-light/60">–</span>;
  if (i.perTonne === null) return <span className="text-charcoal-light">Water only</span>;
  if (i.perTonne < 0) return <span className="font-semibold text-forest">Saves R{fmt.count(-i.perTonne)}</span>;
  return <span className="font-semibold text-charcoal">R{fmt.count(i.perTonne)}</span>;
};

const StepBadge = ({ n }) =>
  n > 0 ? (
    <span className="inline-block whitespace-nowrap rounded-sm bg-forest/10 px-1.5 py-0.5 text-[11px] font-semibold text-forest-deep">Step {n}</span>
  ) : (
    <span className="text-charcoal-light/60">–</span>
  );

const signedTonnes = (v) => `${v > 0 ? '+' : MINUS}${tonnes(Math.abs(v))}`;

const names = (items) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`);
const sameSet = (a, b) => a.length === b.length && a.every((id) => b.includes(id));

/**
 * The initiatives scope by scope, with the cheapest combination that reaches
 * the target. Each row is one initiative on its own by 2030: the tonnes it
 * moves in each scope (a rise shows as such, e.g. electric vans charging from
 * the grid), its up-front cost and its net cost per tonne. The checkboxes are
 * the dashboard's shared initiative selection; "Use this plan" applies the
 * cheapest combination for the chosen goal.
 */
const ReductionPlan = ({ summary, selected, onToggle, onApply, plan, goal, onGoal, combined, placeLabel }) => {
  const emitting = summary.filter((i) => i.applies && i.scopes.length).map((i) => i.id);
  const inUse = sameSet(
    selected.filter((id) => emitting.includes(id)),
    plan.ids
  );
  const planNames = plan.ids.map((id) => INITIATIVE_BRIEF[id]);
  const step = (id) => plan.ids.indexOf(id) + 1;
  // `yearly` spreads the up-front cost over each initiative's life and takes off its savings
  const runningText =
    plan.yearly < 0
      ? `and it saves ${fmt.rand(-plan.yearly)} a year overall, with the up-front cost spread over each initiative’s life`
      : `and it costs ${fmt.rand(plan.yearly)} a year overall, with the up-front cost spread over each initiative’s life and its savings taken off`;

  return (
    <div className="space-y-4">
      <div className="rounded-md bg-sand-light/60 p-3.5 md:p-4">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <p className="text-sm font-semibold text-forest-deep">The cheapest way to reach the {TARGET_YEAR} target</p>
          <Segmented
            label="Cheapest by"
            size="small"
            value={goal}
            onChange={onGoal}
            options={Object.entries(PLAN_GOALS).map(([value, label]) => ({ value, label }))}
          />
        </div>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <p className="max-w-3xl text-sm leading-relaxed text-charcoal">
            {plan.meets ? (
              <>
                {plan.ids.length === 1 ? 'One initiative' : `${COUNT_WORDS[plan.ids.length] || plan.ids.length} initiatives`} ({names(planNames)}):{' '}
                <strong className="font-semibold">{fmt.rand(plan.upfront)}</strong> up front, {runningText}. The {TARGET_YEAR} forecast falls to{' '}
                <strong className="font-semibold">{fmt.tonnes(plan.emissions)} tCO₂e</strong>, under the target of {fmt.tonnes(plan.target)}.
              </>
            ) : (
              <>
                No combination reaches the target at {placeLabel}. With every initiative the {TARGET_YEAR} forecast is{' '}
                <strong className="font-semibold">{fmt.tonnes(plan.emissions)} tCO₂e</strong>, {fmt.tonnes(plan.gap)} above the target of{' '}
                {fmt.tonnes(plan.target)}.
              </>
            )}
          </p>
          <button
            type="button"
            onClick={() => onApply(plan.ids)}
            disabled={inUse}
            className="rounded-md bg-forest-deep px-3 py-1.5 text-xs font-semibold text-cream transition-colors hover:bg-forest disabled:cursor-default disabled:bg-forest/15 disabled:text-forest-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {inUse ? 'This plan is selected' : 'Use this plan'}
          </button>
        </div>
      </div>

      {/* Narrow screens: one block per initiative instead of the table */}
      <ul className="divide-y divide-forest-deep/10 @2xl:hidden">
        {summary.map((i) => (
          <li key={i.id} className={`py-3 ${i.applies ? '' : 'opacity-45'}`}>
            <label className={`flex items-start gap-2.5 ${i.applies ? 'cursor-pointer' : 'cursor-default'}`}>
              <input
                type="checkbox"
                checked={selected.includes(i.id)}
                disabled={!i.applies}
                onChange={() => onToggle(i.id)}
                className="mt-0.5 h-4 w-4 flex-shrink-0 accent-forest"
              />
              <span className="min-w-0 flex-1 text-sm">
                <span className="flex items-start justify-between gap-2">
                  <span className="font-semibold text-charcoal">{i.name}</span>
                  {step(i.id) > 0 && <StepBadge n={step(i.id)} />}
                </span>
                <span className="block text-xs text-charcoal-light">{i.applies ? i.where : `Not at ${placeLabel}`}</span>
                {i.applies && (
                  <>
                    <span className="mt-1.5 flex flex-wrap gap-x-3 gap-y-0.5 text-xs tabular-nums text-charcoal">
                      {i.byScope.some((v) => Math.abs(v) >= 0.5)
                        ? i.byScope.map((v, s) =>
                            Math.abs(v) >= 0.5 ? (
                              <span key={s}>
                                Scope {s + 1} <span className={`font-semibold ${v < 0 ? 'text-forest' : 'text-accent'}`}>{signedTonnes(v)} t</span>
                              </span>
                            ) : null
                          )
                        : 'No emissions effect'}
                    </span>
                    <span className="mt-0.5 flex flex-wrap gap-x-3 text-xs tabular-nums text-charcoal">
                      <span>{fmt.rand(i.upfront)} up front</span>
                      {i.perTonne !== null && <span>{perTonneText(i)} a tonne</span>}
                    </span>
                  </>
                )}
              </span>
            </label>
          </li>
        ))}
        <li className="py-3 text-xs text-charcoal">
          <span className="block font-semibold">Selected, together</span>
          <span className="mt-0.5 flex flex-wrap gap-x-3 tabular-nums">
            {combined.byScope.map((v, s) =>
              Math.abs(v) >= 0.5 ? (
                <span key={s}>
                  Scope {s + 1} <span className={`font-semibold ${v < 0 ? 'text-forest' : 'text-accent'}`}>{signedTonnes(v)} t</span>
                </span>
              ) : null
            )}
          </span>
          <span className="mt-0.5 block text-charcoal-light">
            {TARGET_YEAR} forecast{' '}
            <span className={`font-semibold ${combined.onTrack ? 'text-forest' : 'text-accent'}`}>{fmt.tonnes(combined.projected)} tCO₂e</span> against{' '}
            {fmt.tonnes(combined.target)}, overlaps counted once
          </span>
        </li>
      </ul>
      <div className="hidden overflow-x-auto @2xl:block">
        <table className="w-full min-w-[660px] text-sm tabular-nums">
          <thead>
            <tr className="border-b border-forest-deep/15 text-left text-xs text-charcoal-light">
              <th className="py-2 pr-3 font-medium">Initiative</th>
              <th className="px-2 py-2 text-right font-medium">Scope 1</th>
              <th className="px-2 py-2 text-right font-medium">Scope 2</th>
              <th className="px-2 py-2 text-right font-medium">Scope 3</th>
              <th className="px-2 py-2 text-right font-medium">All scopes</th>
              <th className="px-2 py-2 text-right font-medium">Up front</th>
              <th className="px-2 py-2 text-right font-medium">Net cost per tonne</th>
              <th className="py-2 pl-2 text-right font-medium">In the plan</th>
            </tr>
          </thead>
          <tbody>
            {summary.map((i) => {
              const on = selected.includes(i.id);
              return (
                <tr key={i.id} className={`border-b border-forest-deep/5 transition-opacity last:border-0 ${i.applies ? '' : 'opacity-45'}`}>
                  <td className="py-2 pr-3">
                    <label className={`flex items-start gap-2.5 ${i.applies ? 'cursor-pointer' : 'cursor-default'}`}>
                      <input
                        type="checkbox"
                        checked={on}
                        disabled={!i.applies}
                        onChange={() => onToggle(i.id)}
                        className="mt-0.5 h-4 w-4 flex-shrink-0 accent-forest"
                      />
                      <span className="min-w-0">
                        <span className="block font-semibold text-charcoal">{i.name}</span>
                        <span className="block text-xs text-charcoal-light">{i.applies ? i.where : `Not at ${placeLabel}`}</span>
                      </span>
                    </label>
                  </td>
                  {i.byScope.map((v, s) => (
                    <ScopeCell key={s} v={i.applies ? v : 0} />
                  ))}
                  <td className="px-2 py-2.5 text-right text-charcoal">{i.applies && i.tCO2e >= 0.5 ? `${MINUS}${tonnes(i.tCO2e)} t` : '–'}</td>
                  <td className="px-2 py-2.5 text-right text-charcoal">{i.applies ? fmt.rand(i.upfront) : '–'}</td>
                  <td className="px-2 py-2.5 text-right">{perTonneText(i)}</td>
                  <td className="py-2.5 pl-2 text-right">
                    <StepBadge n={step(i.id)} />
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr className="border-t border-forest-deep/15 text-charcoal">
              <td className="py-2.5 pr-3 text-xs">
                <span className="block font-semibold text-charcoal">Selected, together</span>
                <span className="block text-charcoal-light">Overlaps counted once</span>
              </td>
              {combined.byScope.map((v, s) => (
                <ScopeCell key={s} v={v} />
              ))}
              <td className="px-2 py-2.5 text-right font-semibold">{combined.cut >= 0.5 ? `${MINUS}${tonnes(combined.cut)} t` : '–'}</td>
              <td colSpan={3} className="py-2.5 pl-2 text-right text-xs text-charcoal-light">
                {TARGET_YEAR} forecast{' '}
                <span className={`font-semibold ${combined.onTrack ? 'text-forest' : 'text-accent'}`}>{fmt.tonnes(combined.projected)} tCO₂e</span> against{' '}
                {fmt.tonnes(combined.target)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
      <p className="text-xs leading-relaxed text-charcoal-light">
        Each row is one initiative on its own: the tonnes it moves in each scope a year by {TARGET_YEAR}, at full run-rate. Together they overlap (the
        power purchase covers half of whatever grid electricity is left), so the selected total is worked out for the combination. Net cost per
        tonne is the up-front cost spread over the initiative’s life at 10% a year, less the running costs it saves at the scenario’s prices,
        for each tonne it removes. The plan’s steps start with the cheapest per tonne.
      </p>
    </div>
  );
};

export default ReductionPlan;
