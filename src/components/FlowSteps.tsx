import { Check } from 'lucide-react';
import type { Flow } from '../content/projects';

// A numbered journey (for example an onboarding flow) drawn as a grid of step
// cards. The last step is marked as the goal.
const FlowSteps = ({ flow }: { flow: Flow }) => (
  <div className="flow">
    <p className="flow-summary">{flow.summary}</p>
    <ol className="flow-steps">
      {flow.steps.map((step, index) => {
        const last = index === flow.steps.length - 1;
        return (
          <li key={step} className={`flow-step ${last ? 'is-goal' : ''}`}>
            <span className="flow-number" aria-hidden="true">
              {last ? <Check size={16} /> : index + 1}
            </span>
            <span className="flow-label">{step}</span>
          </li>
        );
      })}
    </ol>
  </div>
);

export default FlowSteps;
