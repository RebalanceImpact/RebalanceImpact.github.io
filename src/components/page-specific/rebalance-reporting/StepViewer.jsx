import { useState } from 'react';

/**
 * StepViewer - "How it works" for the RebalanceReporting page.
 * Large screens: pick a step on the left to see that screen of the app on the right.
 * Smaller screens: every step is listed with its screen.
 * groups: [{ group, steps: [{ number, title, description, image, width, height, alt }] }]
 */
const StepViewer = ({ groups }) => {
  const steps = groups.flatMap((group) => group.steps);
  const [activeNumber, setActiveNumber] = useState(steps[0]?.number);

  const groupLabel = (label) => (
    <p className="flex items-center gap-2.5 text-sm font-semibold text-charcoal-light mb-3">
      <span aria-hidden="true" className="w-2 h-2 bg-accent" />
      {label}
    </p>
  );

  return (
    <>
      {/* Large screens */}
      <div className="hidden lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-12 items-center">
        <div className="space-y-8">
          {groups.map((group) => (
            <div key={group.group}>
              {groupLabel(group.group)}
              <ul className="border-t border-forest-deep/10">
                {group.steps.map((step) => {
                  const isActive = step.number === activeNumber;
                  return (
                    <li key={step.number} className="relative border-b border-forest-deep/10">
                      {/* A short kaba bar marks the open step */}
                      <span
                        aria-hidden="true"
                        className={`absolute left-0 top-0 bottom-0 w-0.5 bg-accent origin-top transition-transform duration-500 ${isActive ? 'scale-y-100' : 'scale-y-0'}`}
                      />
                      <button
                        type="button"
                        onClick={() => setActiveNumber(step.number)}
                        aria-pressed={isActive}
                        className={`w-full text-left px-5 py-4 transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                          isActive ? 'bg-white' : 'hover:bg-white/60'
                        }`}
                      >
                        <span className="flex items-baseline gap-4">
                          <span
                            className={`font-display text-2xl transition-colors ${
                              isActive ? 'text-accent' : 'text-sage'
                            }`}
                          >
                            {step.number}
                          </span>
                          <span>
                            <span className="block font-sans font-bold text-lg text-forest-deep">
                              {step.title}
                            </span>
                            {isActive && (
                              <span className="block mt-1 text-sm text-charcoal-light leading-relaxed">
                                {step.description}
                              </span>
                            )}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* All screens load together so switching is instant; only the chosen one shows */}
        {/* Screens are stacked in one grid cell, so the box is as tall as the tallest screen */}
        <div className="grid w-full items-start">

          {steps.map((step) => {
            const isActive = step.number === activeNumber;
            return (
              <img
                key={step.number}
                src={step.image}
                alt={isActive ? step.alt : ''}
                aria-hidden={!isActive}
                width={step.width}
                height={step.height}
                loading="lazy"
                className={`col-start-1 row-start-1 w-full h-auto rounded-md border border-forest-deep/10 shadow-xl transition-opacity duration-500 ${
                  isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Smaller screens */}
      <div className="lg:hidden space-y-12">
        {groups.map((group) => (
          <div key={group.group}>
            {groupLabel(group.group)}
            <ol className="space-y-10">
              {group.steps.map((step) => (
                <li key={step.number}>
                  <div className="flex items-baseline gap-3 mb-2">
                    <span className="font-display text-2xl text-accent">{step.number}</span>
                    <h3 className="font-sans font-bold text-lg text-forest-deep">{step.title}</h3>
                  </div>
                  <p className="text-charcoal-light leading-relaxed mb-4">{step.description}</p>
                  <img
                    src={step.image}
                    alt={step.alt}
                    width={step.width}
                    height={step.height}
                    loading="lazy"
                    className="w-full h-auto rounded-md border border-forest-deep/10 shadow-lg"
                  />
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </>
  );
};

export default StepViewer;
