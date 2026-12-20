
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { lazy, Suspense } from 'react';
import earth from '../../assets/earth.svg';

const EarthScene = lazy(() => import('./EarthScene/EarthScene'));

export default function WelcomeSection() {
  return (
    <section className="welcome" id="dashboard">
      <div className="welcome-copy">
        <div className="eyebrow">
          <Sparkles size={14} /> YOUR PERSONAL ECO COMPANION
        </div>

        <h2>
          Make every day a <span>little greener.</span>
        </h2>

        <p className="welcome-description">
          Understand your environmental impact, build better habits
          and turn small everyday choices into meaningful action.
        </p>

        <a className="primary-button" href="#impact">
          Explore your impact <ArrowUpRight size={17} />
        </a>

        <div className="welcome-footnote">
          <span className="pulse-dot" />
          Your journey towards a lighter footprint starts here
        </div>
      </div>

      <div className="welcome-art" aria-label="Interactive 3D planet Earth">
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <div className="orbit-spark spark-one">✦</div>
        <div className="orbit-spark spark-two">✧</div>

        <Suspense
          fallback={
            <img
              src={earth}
              alt="Illustrated planet Earth"
            />
          }
        >
          <EarthScene />
        </Suspense>

        <div className="earth-caption">
          ONE PLANET. MILLIONS OF SMALL ACTIONS.
        </div>
      </div>

      <div className="welcome-glow" />
    </section>
  );
}
