import { Check, Droplets, RotateCcw, Sparkles } from 'lucide-react';
import bottle from '../../assets/reusable-bottle.svg';

export type ChallengeStatus = 'not-started' | 'active' | 'completed';

type DailyChallengeProps = {
  status: ChallengeStatus;
  onStatusChange: (status: ChallengeStatus) => void;
};

const buttonLabels: Record<ChallengeStatus, string> = {
  'not-started': 'Start challenge',
  active: 'Mark as completed',
  completed: 'Start again',
};

export default function DailyChallenge({
  status,
  onStatusChange,
}: DailyChallengeProps) {
  function handleClick() {
    if (status === 'not-started') {
      onStatusChange('active');
    } else if (status === 'active') {
      onStatusChange('completed');
    } else {
      onStatusChange('not-started');
    }
  }

  return (
    <section className={`challenge-card ${status}`}>
      <div className="challenge-copy">
        <div className="eyebrow"><Sparkles size={14} /> TODAY'S GREEN CHALLENGE</div>
        <h2>Carry a reusable water bottle</h2>
        <p>
          Skip single-use plastic. Carry your reusable bottle and refill it
          throughout the day.
        </p>

        <div className={`challenge-status ${status}`} aria-live="polite">
          <span className="status-indicator">
            {status === 'completed' ? <Check size={13} /> : null}
          </span>
          {status === 'not-started' && 'Ready when you are'}
          {status === 'active' && 'Your challenge is in progress'}
          {status === 'completed' && 'Challenge completed. Great work!'}
        </div>

        <button className="secondary-button" onClick={handleClick}>
          {status === 'completed' ? <RotateCcw size={16} /> : <Check size={16} />}
          {buttonLabels[status]}
        </button>
      </div>

      <div className="challenge-art">
        <div className="challenge-art-circle">
          <img src={bottle} alt="Reusable water bottle illustration" />
        </div>
        <div className="challenge-art-label"><Droplets size={14} /> REFILL. REUSE. REPEAT.</div>
        {status === 'completed' && <div className="completion-sparkle">✦</div>}
      </div>
    </section>
  );
}
