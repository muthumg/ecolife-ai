
import { useEffect, useState } from 'react';
import './App.css';

import Sidebar from './components/layout/Sidebar';
import Topbar from './components/layout/Topbar';
import WelcomeSection from './components/dashboard/WelcomeSection';
import ImpactCards from './components/dashboard/ImpactCards';
import DailyChallenge, {
  type ChallengeStatus,
} from './components/dashboard/DailyChallenge';

function App() {
  // Load saved challenge status when the app starts
  const [challengeStatus, setChallengeStatus] =
    useState<ChallengeStatus>(() => {
      const savedStatus = localStorage.getItem('eco-challenge-status');

      if (
        savedStatus === 'not-started' ||
        savedStatus === 'active' ||
        savedStatus === 'completed'
      ) {
        return savedStatus;
      }

      return 'not-started';
    });

  // Load saved Green Actions count
  const [greenActions, setGreenActions] = useState<number>(() => {
    const savedActions = localStorage.getItem('eco-green-actions');

    return savedActions ? Math.max(0, Number(savedActions) || 0) : 0;
  });

  // Save challenge status whenever it changes
  useEffect(() => {
    localStorage.setItem('eco-challenge-status', challengeStatus);
  }, [challengeStatus]);

  // Save Green Actions whenever the count changes
  useEffect(() => {
    localStorage.setItem('eco-green-actions', String(greenActions));
  }, [greenActions]);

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
