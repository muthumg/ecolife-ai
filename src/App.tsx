
import { useState } from 'react';
import './App.css';

function Navbar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-icon">🌱</span>
        <span>EcoLife AI</span>
      </div>

      <p className="menu-heading">MENU</p>

      <nav>
        <a className="nav-link active" href="#">🏠 Dashboard</a>
        <a className="nav-link" href="#">🌍 Carbon Footprint</a>
        <a className="nav-link" href="#">♻️ Waste Assistant</a>
        <a className="nav-link" href="#">🎯 Green Challenges</a>
        <a className="nav-link" href="#">📊 My Progress</a>
      </nav>

      <div className="sidebar-footer">
        <span>🌿</span>
        <p>Small steps create a greener future.</p>
      </div>
    </aside>
  );
}

function WelcomeSection() {
  return (
    <section className="welcome">
      <div>
        <p className="eyebrow">YOUR PERSONAL ECO COMPANION</p>
        <h1>Make every day a little greener.</h1>
        <p className="welcome-description">
          Understand your impact, discover better habits
          and take action for a healthier planet.
        </p>
        <button className="primary-button">
          Explore your impact →
        </button>
      </div>

      <div className="welcome-illustration">🌎</div>
    </section>
  );
}

function ImpactCards() {
  const impacts = [
    { icon: '🌍', label: 'Carbon footprint', value: 'Not calculated', detail: 'Start your first assessment' },
    { icon: '💧', label: 'Water saved', value: '0 L', detail: 'No activities tracked yet' },
    { icon: '♻️', label: 'Green actions', value: '0', detail: 'Your journey starts here' },
  ];

  return (
    <section className="impact-section">
      <div className="section-heading">
        <div>
          <h2>Your environmental impact</h2>
          <p>Your progress will appear here.</p>
        </div>
      </div>

      <div className="impact-grid">
        {impacts.map((item) => (
          <article className="impact-card" key={item.label}>
            <div className="impact-icon">{item.icon}</div>
            <p className="card-label">{item.label}</p>
            <h3>{item.value}</h3>
            <p className="card-detail">{item.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}


function DailyChallenge() {
  const [status, setStatus] = useState<
    'not-started' | 'active' | 'completed'
  >('not-started');

  function handleChallengeClick() {
    if (status === 'not-started') {
      setStatus('active');
    } else if (status === 'active') {
      setStatus('completed');
    } else {
      setStatus('not-started');
    }
  }

  const buttonText = {
    'not-started': 'Start challenge',
    active: 'Mark as completed',
    completed: 'Start again',
  };

  return (
    <section className="challenge-card">
      <div>
        <p className="eyebrow">TODAY'S GREEN CHALLENGE</p>

        <h2>Carry a reusable water bottle</h2>

        <p>
          Avoid single-use plastic bottles by carrying
          your own reusable bottle today.
        </p>

        <p className="challenge-status">
          {status === 'not-started' && 'Not started yet'}
          {status === 'active' && 'Your challenge is in progress!'}
          {status === 'completed' && '🎉 Challenge completed!'}
        </p>

        <button
          className="secondary-button"
          onClick={handleChallengeClick}
        >
          {buttonText[status]}
        </button>
      </div>

      <div className="challenge-illustration">
        🚰
      </div>
    </section>
  );
}


function App() {
  return (
    <div className="app-layout">
      <Navbar />

      <main className="main-content">
        <header className="topbar">
          <p>Dashboard</p>
          <span className="profile">🌱 Eco Explorer</span>
        </header>

        <div className="page-content">
          <WelcomeSection />
          <ImpactCards />
          <DailyChallenge />
        </div>
      </main>
    </div>
  );
}

export default App;
