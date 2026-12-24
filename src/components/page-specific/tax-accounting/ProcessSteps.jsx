import { StepsTimeline } from '../../shared';

/**
 * Four numbered steps on a line that inks in as you scroll, as in "How We Work" on Core Services.
 * steps: [{ step, title, description }].
 */
const ProcessSteps = ({ steps }) => <StepsTimeline steps={steps} />;

export default ProcessSteps;
