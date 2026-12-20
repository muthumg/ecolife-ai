import { useState } from 'react';
import './App.css';
import Sidebar from './components/layout/Sidebar';
import Topbar from './components/layout/Topbar';
import WelcomeSection from './components/dashboard/WelcomeSection';
import ImpactCards from './components/dashboard/ImpactCards';
import DailyChallenge, {
  type ChallengeStatus,
} from './components/dashboard/DailyChallenge';

function App() {
  const [challengeStatus, setChallengeStatus] =
    useState<ChallengeStatus>('not-started');
  const [greenActions, setGreenActions] = useState(0);

  function handleChallengeStatusChange(nextStatus: ChallengeStatus) {
    if (nextStatus === 'completed' && challengeStatus !== 'completed') {
      setGreenActions((current) => current + 1);
    }

    setChallengeStatus(nextStatus);
  }

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <Topbar />

        <div className="page-content">
          <WelcomeSection />

          <ImpactCards greenActions={greenActions} />

          <DailyChallenge
            status={challengeStatus}
            onStatusChange={handleChallengeStatusChange}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
