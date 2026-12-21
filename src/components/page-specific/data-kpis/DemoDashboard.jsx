import { useState } from 'react';
import { ArrowLeftRight } from 'lucide-react';
import SustainabilityDashboard from './dashboard/SustainabilityDashboard';
import BusinessDashboard from './dashboard/BusinessDashboard';
import DashboardGuide from './dashboard/DashboardGuide';

const VIEWS = {
  sustainability: {
    Component: SustainabilityDashboard,
    tabs: [
      { id: 'ghg', label: 'GHG Emissions' },
      { id: 'energy', label: 'Energy & Water' },
      { id: 'safety', label: 'Health & Safety' },
      { id: 'finance', label: 'Climate & Financial Risk' },
    ],
    switchTo: 'business',
    switchLabel: 'View Business Dashboard',
    steps: [
      { id: 'insight', title: 'Click an insight at the top', detail: 'It applies the filter or highlight that shows the evidence. Click again to undo.' },
      { id: 'play', title: 'Press Play months', detail: 'Step through the year and watch every card and chart follow.' },
      {
        id: 'month',
        title: 'Click a month or a red marker',
        detail: 'A month filters the whole dashboard. A marker opens a note on what happened and what it did; it never filters.',
      },
      { id: 'location', title: 'Click a location bar', detail: 'The whole dashboard filters to that site.' },
      { id: 'highlight', title: 'Click a scope card, segment or legend item', detail: 'That series stands out and the trend axis fits it.' },
      {
        id: 'initiative',
        title: 'Change the planned initiatives',
        detail: 'Each moves only the scopes it acts on. Try the cheapest plan to the target, under the forecast.',
      },
      { id: 'carbonPrice', title: 'Move the carbon price slider', detail: 'On Climate & Financial Risk, costs and exposure update as you move it.' },
    ],
  },
  business: {
    Component: BusinessDashboard,
    tabs: [
      { id: 'overview', label: 'Executive Overview' },
      { id: 'cash', label: 'Cash & Debtors' },
      { id: 'decisions', label: 'Decisions & Forecast' },
    ],
    switchTo: 'sustainability',
    switchLabel: 'View Sustainability Dashboard',
    steps: [
      { id: 'insight', title: 'Click an insight at the top', detail: 'It applies the filter or month that shows the evidence. Click again to undo.' },
      { id: 'play', title: 'Press Play months', detail: 'Step through the year and watch the cards, doughnuts and ledger follow.' },
      {
        id: 'month',
        title: 'Click a month or a red marker',
        detail: 'A month filters the dashboard. A marker opens a note on what happened, such as a fee rise; it never filters.',
      },
      { id: 'client', title: 'Click a client', detail: 'In the doughnut or ledger, to filter to that client.' },
      { id: 'expense', title: 'Click an expense type', detail: 'Its trend shows on the chart and the ledger filters to it.' },
      { id: 'account', title: 'Open the Account Summary', detail: 'Profit & Loss and the Balance Sheet start closed. Open one to see each account.' },
      { id: 'cash', title: 'Open Cash & Debtors', detail: 'See collections, ageing and the bank balance.' },
      {
        id: 'decide',
        title: 'Test a decision',
        detail: 'On Decisions & Forecast, change the numbers of a decision, such as a new client on long terms, and compare the options.',
      },
    ],
  },
};

/**
 * Interactive dashboard demo with two example dashboards (sustainability
 * reporting, and day-to-day business performance) and a guide beside it that
 * ticks off each interaction as the visitor tries it.
 */
const DemoDashboard = ({ initialView = 'sustainability' }) => {
  const [viewId, setViewId] = useState(initialView);
  const [tabs, setTabs] = useState({ sustainability: 'ghg', business: 'overview' });
  const [done, setDone] = useState({ sustainability: [], business: [] });

  const view = VIEWS[viewId];
  const tab = tabs[viewId];
  const { Component } = view;

  const track = (id) =>
    setDone((prev) => (prev[viewId].includes(id) ? prev : { ...prev, [viewId]: [...prev[viewId], id] }));
  const selectTab = (id) => {
    setTabs((prev) => ({ ...prev, [viewId]: id }));
    if (viewId === 'business' && id === 'cash') track('cash');
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_14rem] xl:items-start">
      {/* The header stacks by the dashboard's own width, so the tabs never scroll beside the page contents */}
      <div className="@container order-2 min-w-0 overflow-hidden rounded-md border border-forest-deep/15 bg-cream shadow-md xl:order-1">
        <div className="flex flex-col-reverse gap-2 bg-forest-deep px-4 pt-3 @min-[52rem]:flex-row @min-[52rem]:items-end @min-[52rem]:justify-between md:px-6">
          <div role="tablist" aria-label="Dashboard pages" className="-mx-4 flex min-w-0 gap-1 overflow-x-auto px-4 @min-[52rem]:mx-0 @min-[52rem]:px-0">
            {view.tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={t.id === tab}
                onClick={() => selectTab(t.id)}
                className={`relative whitespace-nowrap px-3 pb-3 pt-2 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-soft ${
                  t.id === tab ? 'text-cream' : 'text-sand-light/65 hover:text-cream'
                }`}
              >
                {t.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-3 bottom-0 h-0.5 origin-left bg-accent-soft transition-transform duration-500 ease-ink ${t.id === tab ? 'scale-x-100' : 'scale-x-0'}`}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setViewId(view.switchTo)}
            className="inline-flex flex-shrink-0 items-center gap-2 self-end rounded-md bg-accent px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-accent-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-sandstone md:text-sm @min-[52rem]:mb-2.5 @min-[52rem]:self-auto"
          >
            <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
            {view.switchLabel}
          </button>
        </div>

        <div key={viewId} className="p-4 md:p-6">
          <Component tab={tab} onAction={track} />
        </div>
      </div>

      <div className="order-1 xl:sticky xl:top-[calc(var(--header-h)+2rem)] xl:order-2">
        <DashboardGuide steps={view.steps} done={done[viewId]} />
      </div>
    </div>
  );
};

export default DemoDashboard;
